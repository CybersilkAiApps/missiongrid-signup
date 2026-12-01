# MissionGrid founding sign-up — setup (missiongrid.cloud)

## 1. Activate email delivery to hello@cybersilk.online (one time, ~2 min)
Sign-ups are emailed through FormSubmit (free, no account needed).
1. Once the site is live, submit the form once yourself.
2. That first try will show an error on the page. That's expected: FormSubmit sends an **activation email** to hello@cybersilk.online instead.
3. Open that email and click **Activate Form**.
4. Submit the form again. You should now receive a "New MissionGrid founder: …" email with the details in a table.

**Recommended, to stop spam bots scraping your address:** FormSubmit's activation/confirmation email includes a random string alias (e.g. `a1b2c3d4e5…`). In `index.html`, replace
`https://formsubmit.co/ajax/hello@cybersilk.online`
with
`https://formsubmit.co/ajax/YOUR_RANDOM_STRING`
and re-upload.

Note: the site has to be live on missiongrid.cloud for activation, because FormSubmit ties the form to the page it's submitted from.

## 2. Put it on GitHub Pages
1. On GitHub, create a new **public** repo under CybersilkAiApps, e.g. `missiongrid-signup`.
2. Upload `index.html` and `CNAME` to the root.
3. Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Custom domain should read `missiongrid.cloud` (from the CNAME file). Tick **Enforce HTTPS** once it becomes available.

## 3. Point missiongrid.cloud at GitHub (at your domain registrar's DNS)
Remove any old A/AAAA/CNAME records left from Lovable or Firebase, then add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | cybersilkaiapps.github.io |

DNS can take from a few minutes up to 24 hours. HTTPS is issued automatically after it resolves.

## Optional: also log sign-ups to a Google Sheet
Email alone is fine to start. If you later want a running list you can sort and export:
1. New Google Sheet → Extensions → Apps Script → paste `apps-script.gs` → Save.
2. Deploy → New deployment → **Web app**, Execute as **Me**, access **Anyone** → copy the `/exec` URL.
3. In `index.html`, set `window.MG_SHEET_ENDPOINT = "…/exec";`

## Tracking
Links like `https://missiongrid.cloud/?utm_source=tiktok&utm_campaign=founding` show up in each email's "Source" line.
