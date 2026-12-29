import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import {
  defaultNotify, dueReminders, CLASS_DAYS, generateNtfyTopic, isValidNtfyTopic,
  ntfyTopicUrl, platformNotifyReport, testNotificationCopy, isValidVapidPublicKey,
  urlBase64ToUint8Array
} from '../assets/notify.js';
import {
  kindFromEvent, reminderPayload, parseSubscriptions, ntfyHeaders, SCHEDULE_KIND
} from './push/payload.mjs';

const SAMPLE_VAPID_PUBLIC = 'BCfEdQGQmCjPjHZpDuszX7GIPURjn9BFkRp7Z21qPukM4O1GFiFzaQtx0uZ_ndYdevsmPzyKWjxlyeWtAUqdzOk';

test('existing in-app reminder rules still fire for daily time and class days', () => {
  const cfg = { ...defaultNotify(), enabled: true, daily: true, dailyTime: '19:00', classDays: true };
  const wed = new Date(2026, 11, 23, 17, 5);
  assert.equal(wed.getDay(), 3);
  assert.ok(CLASS_DAYS.includes(3) && CLASS_DAYS.includes(6));
  assert.ok(dueReminders(cfg, wed).some(x => x.id === 'class'));
  assert.ok(dueReminders(cfg, new Date(2026, 11, 23, 19, 1)).some(x => x.id === 'daily'));
  assert.equal(dueReminders(cfg, new Date(2026, 11, 23, 10, 0)).length, 0);
});

test('generated ntfy topics are private, valid, and not a short guessable name', () => {
  const topic = generateNtfyTopic();
  assert.equal(isValidNtfyTopic(topic), true);
  assert.match(topic, /^lpf-[a-z0-9]{24}$/);
  assert.equal(isValidNtfyTopic('french'), false);
  assert.equal(isValidNtfyTopic('lpf-short'), false);
  assert.equal(ntfyTopicUrl(topic), 'https://ntfy.sh/' + topic);
  const a = generateNtfyTopic();
  const b = generateNtfyTopic();
  assert.notEqual(a, b);
});

test('platform copy stays honest about the in-app test versus closed-app delivery', () => {
  const iphoneTab = platformNotifyReport({
    permission: 'unsupported', standalone: false, appleMobile: true, mac: false, push: false
  });
  assert.match(iphoneTab, /Home Screen/);
  assert.match(iphoneTab, /ntfy/);
  const granted = testNotificationCopy({ ok: true, state: 'granted' });
  assert.match(granted, /ne prouve pas qu’un rappel arrivera après la fermeture de l’app/);
  const denied = testNotificationCopy({ ok: false, state: 'denied' });
  assert.match(denied, /bloquées/);
  assert.ok(granted.length < 120 && denied.length < 120);
});

test('schedule strings map to the three reminder kinds', () => {
  assert.equal(kindFromEvent({ schedule: '0 19 * * *' }), 'daily');
  assert.equal(kindFromEvent({ schedule: '0 17 * * 3,6' }), 'class');
  assert.equal(kindFromEvent({ schedule: '30 22 * * *' }), 'streak');
  assert.equal(kindFromEvent({ kind: 'test', schedule: '0 19 * * *' }), 'test');
  assert.equal(SCHEDULE_KIND['0 17 * * 3,6'], 'class');
});

test('payload text is generic and always includes a click target', () => {
  for (const kind of ['daily', 'class', 'streak', 'test']) {
    const payload = reminderPayload(kind);
    assert.equal(payload.kind, kind);
    assert.ok(payload.title && payload.body);
    assert.match(payload.url, /#parcours$/);
  }
  assert.match(reminderPayload('streak').body, /ne voit pas votre progression/);
  assert.match(reminderPayload('class').body, /17:00/);
  assert.match(reminderPayload('daily', 'en').body, /short French session/);
});

test('subscription JSON accepts one device or a list, and rejects incomplete entries', () => {
  const one = { endpoint: 'https://example.test/push', keys: { p256dh: 'abc', auth: 'def' } };
  assert.equal(parseSubscriptions(JSON.stringify(one)).length, 1);
  assert.equal(parseSubscriptions(JSON.stringify([one, one])).length, 2);
  assert.equal(parseSubscriptions(JSON.stringify({ subscriptions: [one] })).length, 1);
  assert.throws(() => parseSubscriptions(JSON.stringify({ endpoint: 'https://example.test/push' })));
  assert.deepEqual(parseSubscriptions(''), []);
});

test('ntfy headers carry title and click URL, and a token only when provided', () => {
  const payload = reminderPayload('daily');
  const headers = ntfyHeaders(payload);
  assert.equal(headers.Title, payload.title);
  assert.equal(headers.Click, payload.url);
  assert.equal(headers.Authorization, undefined);
  assert.equal(ntfyHeaders(payload, 'tk_example').Authorization, 'Bearer tk_example');
});

test('VAPID public keys must decode to 65 bytes', () => {
  assert.equal(isValidVapidPublicKey(SAMPLE_VAPID_PUBLIC), true);
  assert.equal(urlBase64ToUint8Array(SAMPLE_VAPID_PUBLIC).length, 65);
  assert.equal(isValidVapidPublicKey('too-short'), false);
});

test('sender dry run succeeds with no secrets and does not print a topic', () => {
  const result = spawnSync(process.execPath, ['scripts/push/send.mjs'], {
    encoding: 'utf8',
    env: { ...process.env, DRY_RUN: '1', KIND: 'test', NTFY_TOPIC: '', PUSH_SUBSCRIPTIONS: '' }
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Dry run/);
  assert.match(result.stdout, /ntfy configured: no/);
});

test('workflow, docs and service worker cover closed-app delivery', () => {
  const workflow = fs.readFileSync('.github/workflows/reminders.yml', 'utf8');
  assert.match(workflow, /timezone: Asia\/Tehran/);
  assert.match(workflow, /secrets\.NTFY_TOPIC/);
  assert.match(workflow, /secrets\.PUSH_SUBSCRIPTIONS/);
  assert.match(workflow, /workflow_dispatch/);
  const docs = fs.readFileSync('docs/NOTIFICATIONS.md', 'utf8');
  assert.match(docs, /iPhone/);
  assert.match(docs, /Mac/);
  assert.match(docs, /NTFY_TOPIC/);
  const sw = fs.readFileSync('assets/sw.js', 'utf8');
  assert.match(sw, /addEventListener\('push'/);
  assert.match(sw, /showNotification/);
});
