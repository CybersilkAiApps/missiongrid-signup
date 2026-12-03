# MissionGrid founding sign-up — setup (missiongrid.cloud)

## 1. Collect sign-ups in a Google Sheet (~3 min)
Each sign-up is added as a row, and you get an email at hello@cybersilk.online for each one.

1. Create a new Google Sheet, e.g. "MissionGrid Founding Sign-ups".
2. Extensions → Apps Script. Delete the starter code, paste in all of `apps-script.gs`, and Save.
3. Deploy → New deployment → click the gear → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy. Google asks you to authorise: choose your account → Advanced → "Go to … (unsafe)" → Allow.
     (That warning shows for any personal script. It's your own code, running on your own sheet.)
4. Copy the **Web app URL** (ends in `/exec`).
5. In `index.html`, paste it in:
   `window.MG_SHEET_ENDPOINT = "https://script.google.com/macros/s/…/exec";`
   Commit to GitHub.

Until step 5, the form runs in demo mode and saves nothing.
A "Signups" tab is created automatically on the first sign-up. Duplicate emails are skipped.
To turn email alerts off, set `NOTIFY_EMAIL = ''` in the script and redeploy (Deploy → Manage deployments → edit → New version).

## 2. Put it on GitHub Pages
1. Repo: https://github.com/CybersilkAiApps/missiongrid-signup
2. Settings → bottom of the page → Change visibility → **Public** (free Pages needs a public repo).
3. Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Custom domain should read `missiongrid.cloud`. Tick **Enforce HTTPS** once it's available.

## 3. Point missiongrid.cloud at GitHub (at your domain registrar's DNS)
Remove any old A/AAAA/CNAME records left from Lovable or Firebase, then add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | cybersilkaiapps.github.io |

DNS can take from a few minutes up to 24 hours.

## Tracking
Links like `https://missiongrid.cloud/?utm_source=tiktok&utm_campaign=founding` fill the UTM columns in the sheet.


## PostHog analytics
1. In PostHog, open Settings → Project and copy the **Project API key** (starts with `phc_`).
2. Paste it into `posthog.js`: `var MG_POSTHOG_KEY = "phc_…";` and commit. (EU cloud project? Also set `MG_POSTHOG_HOST` to `https://eu.i.posthog.com`.)
3. Until the key is set, PostHog doesn't load.

Events sent: `$pageview`, `$pageleave`, `signup_form_started`, `signup_validation_error` (with `reason`), `founding_signup` (role, agents, UTM tags) and `signup_failed`. Each sign-up is identified by email, so you can see the visits that led to it. Session replays mask typed input.
