/**
 * MissionGrid founding sign-ups -> Google Sheet
 * Paste into Extensions > Apps Script on your sign-up sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Copy the /exec URL into index.html (MG_SIGNUP_ENDPOINT).
 */
const SHEET_NAME = 'Signups';
const NOTIFY_EMAIL = 'hello@cybersilk.online'; // set to '' to turn off email alerts
const HEADERS = ['Timestamp', 'Name', 'Email', 'Role', 'Agents', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Ref', 'Page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const email = String(d.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false, error: 'bad email' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); }

    // Skip duplicates
    const last = sh.getLastRow();
    if (last > 1) {
      const emails = sh.getRange(2, 3, last - 1, 1).getValues().flat().map(String);
      if (emails.includes(email)) return out({ ok: true, duplicate: true });
    }

    const clip = v => String(v || '').slice(0, 300);
    sh.appendRow([new Date(), clip(d.name), email, clip(d.role), clip(d.agents),
                  clip(d.utm_source), clip(d.utm_medium), clip(d.utm_campaign), clip(d.ref), clip(d.page)]);
    if (NOTIFY_EMAIL) {
      const src = [d.utm_source, d.utm_medium, d.utm_campaign, d.ref].filter(Boolean).join(' / ') || 'direct';
      MailApp.sendEmail({
        to: NOTIFY_EMAIL, replyTo: email,
        subject: 'New MissionGrid founder: ' + clip(d.name),
        body: 'Name: ' + clip(d.name) + '\nEmail: ' + email + '\nRole: ' + clip(d.role) +
              '\nAgents used: ' + (clip(d.agents) || '-') + '\nSource: ' + src +
              '\nTotal sign-ups: ' + (sh.getLastRow() - 1) + '\n\nSheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
      });
    }
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
