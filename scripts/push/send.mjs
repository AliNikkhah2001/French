/**
 * Send one reminder through ntfy and/or Web Push.
 * Secrets come from the environment. The topic is never printed in full.
 *
 *   KIND=test node scripts/push/send.mjs
 *   DRY_RUN=1 KIND=daily node scripts/push/send.mjs
 */
import { kindFromEvent, ntfyHeaders, parseSubscriptions, reminderPayload } from './payload.mjs';

const NTFY_SERVER = (process.env.NTFY_SERVER || 'https://ntfy.sh').replace(/\/$/, '');

function configured() {
  return {
    ntfy: Boolean(String(process.env.NTFY_TOPIC || '').trim()),
    push: Boolean(String(process.env.PUSH_SUBSCRIPTIONS || '').trim()
      && String(process.env.VAPID_PUBLIC || '').trim()
      && String(process.env.VAPID_PRIVATE || '').trim())
  };
}

async function sendNtfy(payload) {
  const topic = String(process.env.NTFY_TOPIC || '').trim();
  if (!topic) return { skipped: true, channel: 'ntfy' };
  if (!/^[-_A-Za-z0-9]{16,64}$/.test(topic)) {
    throw new Error('NTFY_TOPIC must be 16–64 characters of letters, digits, dash or underscore.');
  }
  const token = String(process.env.NTFY_TOKEN || '').trim();
  const response = await fetch(NTFY_SERVER + '/' + encodeURIComponent(topic), {
    method: 'POST',
    headers: ntfyHeaders(payload, token),
    body: payload.body
  });
  if (!response.ok) {
    throw new Error('ntfy publish failed with HTTP ' + response.status);
  }
  return { skipped: false, channel: 'ntfy', status: response.status };
}

async function sendWebPush(payload) {
  const raw = String(process.env.PUSH_SUBSCRIPTIONS || '').trim();
  const publicKey = String(process.env.VAPID_PUBLIC || '').trim();
  const privateKey = String(process.env.VAPID_PRIVATE || '').trim();
  if (!raw || !publicKey || !privateKey) return { skipped: true, channel: 'web-push', sent: 0 };
  const subscriptions = parseSubscriptions(raw);
  const subject = String(process.env.VAPID_SUBJECT || 'https://alinikkhah2001.github.io/French/').trim();
  const { sendNotification, setVapidDetails } = await import('web-push');
  setVapidDetails(subject, publicKey, privateKey);
  const body = JSON.stringify({
    title: payload.title,
    body: payload.body,
    tag: payload.tag,
    url: './#parcours'
  });
  let sent = 0;
  const errors = [];
  for (const subscription of subscriptions) {
    try {
      await sendNotification(subscription, body);
      sent += 1;
    } catch (error) {
      const status = error?.statusCode || error?.status || '';
      errors.push('Web Push failed' + (status ? ' (' + status + ')' : '') + '. Re-copy the subscription if it expired.');
    }
  }
  if (errors.length && !sent) throw new Error(errors.join(' '));
  return { skipped: false, channel: 'web-push', sent, errors };
}

async function main() {
  const kind = kindFromEvent({
    kind: process.env.KIND || process.env.INPUT_KIND,
    schedule: process.env.SCHEDULE
  });
  const payload = reminderPayload(kind);
  const ready = configured();
  console.log('Reminder kind: ' + kind);
  console.log('ntfy configured: ' + (ready.ntfy ? 'yes' : 'no'));
  console.log('Web Push configured: ' + (ready.push ? 'yes' : 'no'));

  if (process.env.DRY_RUN === '1') {
    console.log('Dry run: no message sent.');
    return;
  }

  if (!ready.ntfy && !ready.push) {
    console.log('No reminder channel is configured yet. Add NTFY_TOPIC (and optionally Web Push secrets), then run this workflow again. See docs/NOTIFICATIONS.md.');
    return;
  }

  const results = [];
  if (ready.ntfy) results.push(await sendNtfy(payload));
  else console.log('ntfy skipped: NTFY_TOPIC is not set.');

  if (ready.push) results.push(await sendWebPush(payload));
  else console.log('Web Push skipped: subscription or VAPID secrets are not set.');

  for (const result of results) {
    if (result.channel === 'ntfy' && !result.skipped) console.log('ntfy: sent');
    if (result.channel === 'web-push' && !result.skipped) {
      console.log('Web Push: sent to ' + result.sent + ' subscription(s)');
      (result.errors || []).forEach(msg => console.log(msg));
    }
  }
}

main().catch(error => {
  console.error(error.message || error);
  process.exitCode = 1;
});
