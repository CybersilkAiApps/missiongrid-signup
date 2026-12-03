/**
 * MissionGrid founding sign-ups -> Google Sheet
 * Paste into Extensions > Apps Script on your sign-up sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Copy the /exec URL into index.html (MG_SHEET_ENDPOINT).
 */
const SHEET_NAME = 'Signups';
const NOTIFY_EMAIL = 'hello@cybersilk.online'; // set to '' to turn off email alerts
const HEADERS = ['Timestamp', 'Name', 'Email', 'Role', 'Agents', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Ref', 'Page', 'Tier',
                 'Features wanted', 'Other wishes', 'Would pay /mo (USD)', 'Heard from'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const email = String(d.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ ok: false, error: 'bad email' });

    const ss = getSheet_();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); }

    // Skip duplicates
    const last = sh.getLastRow();
    if (last > 1) {
      const emails = sh.getRange(2, 3, last - 1, 1).getValues().flat().map(String);
      if (emails.includes(email)) return out({ ok: true, duplicate: true });
    }

    // Make sure every header exists (adds the new survey columns to an existing sheet)
    HEADERS.forEach((h, i) => { if (sh.getRange(1, i + 1).getValue() !== h) sh.getRange(1, i + 1).setValue(h); });
    const founderNo = sh.getLastRow(); // header is row 1, so this is the new sign-up's number
    const tier = '2 months free';
    const clip = v => String(v || '').slice(0, 300);
    sh.appendRow([new Date(), clip(d.name), email, clip(d.role), clip(d.agents),
                  clip(d.utm_source), clip(d.utm_medium), clip(d.utm_campaign), clip(d.ref), clip(d.page), tier,
                  clip(d.features), clip(d.wish), clip(d.pay), clip(d.heard)]);
    if (NOTIFY_EMAIL) {
      const src = [d.utm_source, d.utm_medium, d.utm_campaign, d.ref].filter(Boolean).join(' / ') || 'direct';
      MailApp.sendEmail({
        to: NOTIFY_EMAIL, replyTo: email,
        subject: 'New MissionGrid founder #' + founderNo + ' (' + tier + '): ' + clip(d.name),
        body: 'Name: ' + clip(d.name) + '\nEmail: ' + email + '\nRole: ' + clip(d.role) +
              '\nAgents used: ' + (clip(d.agents) || '-') +
              '\nFeatures wanted: ' + (clip(d.features) || '-') + '\nOther wishes: ' + (clip(d.wish) || '-') +
              '\nWould pay /mo: ' + (clip(d.pay) || '-') + '\nHeard from: ' + (clip(d.heard) || '-') +
              '\nSource: ' + src +
              '\nTier: ' + tier + '\nTotal sign-ups: ' + (sh.getLastRow() - 1) + '\n\nSheet: ' + ss.getUrl()
      });
    }
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

/** GET ?action=count -> { signups }. Returns counts only. */
function doGet(e) {
  const sh = getSheet_().getSheetByName(SHEET_NAME);
  const signups = sh ? Math.max(0, sh.getLastRow() - 1) : 0;
  return out({ ok: true, signups: signups });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Uses the sheet this script is attached to. If the script was made on its own
 * (script.google.com), it creates "MissionGrid Founding Sign-ups" in your Drive once
 * and reuses it from then on.
 */
function getSheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create('MissionGrid Founding Sign-ups');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

/** Run this once from the editor (select "setup" > Run) to approve access and create the sheet. */
function setup() {
  const ss = getSheet_();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); }
  if (NOTIFY_EMAIL) MailApp.getRemainingDailyQuota();
  Logger.log('Sign-ups sheet: ' + ss.getUrl());
}
