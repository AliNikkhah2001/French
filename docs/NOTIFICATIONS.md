# Notifications and study reminders

Le Petit Français is a static GitHub Pages app. It cannot wake a closed iPhone or Mac by itself. Closed-app reminders come from a free GitHub Actions workflow that posts to **ntfy** (primary) and, optionally, **Web Push**.

The in-app reminder switches still work while the app is open. The **Envoyer une notification de test** button only proves that this browser can show a banner. It does not prove that a reminder will arrive after you close the app.

Times below are **Asia/Tehran**:

| Reminder | When |
|---|---|
| Class day | Wednesday and Saturday, 17:00 |
| Daily study | Every day, 19:00 |
| Evening streak nudge | Every day, 22:30 |

The evening nudge is generic. The workflow cannot read progress stored on the phone, and it cannot read the in-app interface language either. Reminder text defaults to French. Set the repository variable `UI_LANG` to `en` if you want the GitHub workflow to send English reminder text. GitHub may start a scheduled run a few minutes late.

The workflow file is `.github/workflows/reminders.yml`. Scheduled runs start only after that file is on `main`.

---

## One-time setup (do this once)

You need a GitHub account that can edit this repository’s Actions secrets.

### 1. Create a private ntfy topic

1. Open the live app: https://alinikkhah2001.github.io/French/
2. Open **Réglages**.
3. Under **Rappels fermés · ntfy**, tap **Générer un sujet privé**.
4. Tap **Copier le sujet**. Keep this string private. Anyone who knows it can read or send to that topic on ntfy.sh.

You can also type your own topic if it is 16–64 characters and uses only letters, digits, `-` or `_`. Do not use a short name such as `french` or `ali`.

The topic stays on that device. It is **not** committed to the repository.

### 2. Save the topic as a GitHub secret

1. Open https://github.com/AliNikkhah2001/French/settings/secrets/actions
2. Click **New repository secret**.
3. Name: `NTFY_TOPIC`
4. Value: the exact topic from step 1.
5. Save.

Optional: if you later reserve the topic on ntfy and create an access token, add a second secret `NTFY_TOKEN`. Leave it unset for the free public ntfy.sh topic.

Do **not** put the topic in a committed file, a public gist, or the app source.

### 3. Subscribe on the iPhone (ntfy app)

1. Install **ntfy** from the App Store: https://apps.apple.com/app/ntfy/id1625396347
2. Open ntfy and allow notifications when iOS asks.
3. Tap **Subscribe to topic** (or the **+** button).
4. Paste the same private topic. Leave the server as `ntfy.sh`.
5. Subscribe.

ntfy works even if Le Petit Français is closed, and even if the Home Screen web app is not installed.

### 4. Subscribe on the Mac (ntfy web app)

ntfy has no separate Mac App Store app. Use the ntfy web app:

1. On the Mac, open Safari and go to https://ntfy.sh/app
2. Allow notifications if Safari asks.
3. On macOS 14 or later: **Share → Add to Dock**. Open ntfy from the Dock after that.
4. Subscribe to the **same** private topic.

If you use Chrome on the Mac, you can install https://ntfy.sh/app from the install icon in the address bar, then subscribe.

### 5. Send a test from GitHub

1. Open https://github.com/AliNikkhah2001/French/actions/workflows/reminders.yml
2. Click **Run workflow**.
3. Choose `test`.
4. Run it.

Within about a minute, ntfy on the iPhone and Mac should show **Test from GitHub Actions**. If the run says `ntfy configured: no`, the `NTFY_TOPIC` secret is missing or the workflow on `main` is older than this setup.

Scheduled reminders start after this file is on `main` and `NTFY_TOPIC` is set.

---

## Optional: Web Push (second channel)

Use this if you also want the Home Screen app or Safari to show a banner without opening ntfy. ntfy remains the primary channel.

Web Push on iPhone works only for a Home Screen web app on iOS 16.4 or later. A Safari tab cannot subscribe.

### A. Generate VAPID keys (once)

On a computer with Node.js:

```bash
npx web-push generate-vapid-keys
```

You get a **public** key and a **private** key. Keep the private key secret.

### B. Store the keys in GitHub

In https://github.com/AliNikkhah2001/French/settings/secrets/actions :

| Name | Kind | Value |
|---|---|---|
| `VAPID_PUBLIC` | Secret | Public key |
| `VAPID_PRIVATE` | Secret | Private key |

Optional variable (Settings → Secrets and variables → Actions → Variables): `VAPID_SUBJECT` = `https://alinikkhah2001.github.io/French/`

### C. Subscribe the iPhone

1. In Safari, open https://alinikkhah2001.github.io/French/
2. **Share → Add to Home Screen**.
3. Open **Le Petit Français from the Home Screen icon**, not from the Safari tab.
4. Réglages → paste the **public** VAPID key → **Abonner cet appareil**.
5. Allow notifications.
6. Tap **Copier l’abonnement push**.

### D. Subscribe the Mac

1. Open https://alinikkhah2001.github.io/French/ in Safari (or Chrome).
2. Réglages → paste the same public VAPID key → **Abonner cet appareil**.
3. Allow notifications.
4. Tap **Copier l’abonnement push**.

Safari on macOS 13+ can use Web Push. Adding the site to the Dock is optional for Safari Web Push, but it helps.

### E. Save the subscription JSON

The secret `PUSH_SUBSCRIPTIONS` holds one JSON object, or a JSON array with one object per device.

One device:

```json
{
  "endpoint": "https://…",
  "keys": { "p256dh": "…", "auth": "…" }
}
```

iPhone and Mac:

```json
[
  { "endpoint": "https://…iphone…", "keys": { "p256dh": "…", "auth": "…" } },
  { "endpoint": "https://…mac…", "keys": { "p256dh": "…", "auth": "…" } }
]
```

Paste the real JSON from **Copier l’abonnement push**. Do not commit it.

If a send later fails with 404 or 410, subscribe again and replace the secret.

Then run the **Study reminders** workflow with `test` again. You should get the ntfy banner and, if Web Push is set up, a banner from the Home Screen app or Safari.

---

## What still works without GitHub secrets

- Réglages → **Activer les rappels**
- Daily reminder switch and time
- Wednesday / Saturday class-day switch
- **Envoyer une notification de test** (in-app banner only)
- Reminders that fire when you open the app after the chosen time

Those in-app checks cannot wake a closed phone. Periodic Background Sync is Chromium-only and does not run on iPhone or Mac Safari.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| Test button shows a banner, but evenings are silent | Finish ntfy steps 1–5. The test button is not a closed-app test. |
| Workflow log: `ntfy configured: no` | Add secret `NTFY_TOPIC` with the exact topic. |
| ntfy app is silent | Confirm the topic matches the secret, notifications are allowed, and the workflow ran on `main`. |
| iPhone Safari tab cannot enable Web Push | Add to Home Screen and open from the icon. Or use ntfy only. |
| Web Push send fails | Confirm `VAPID_PUBLIC`, `VAPID_PRIVATE` and `PUSH_SUBSCRIPTIONS` match the keys and JSON from the device. |
| Scheduled run is late | GitHub Actions cron can delay, especially near the top of the hour. |

Credits: [ntfy](https://ntfy.sh/) (Apache-2.0) and [web-push](https://github.com/web-push-libs/web-push) (MPL-2.0).
