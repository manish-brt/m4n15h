/**
 * Portfolio contact form -> Google Sheet + email to the owner.
 *
 * Setup:
 * 1. Open the Google Sheet that should collect messages > Extensions > Apps Script.
 * 2. Paste this whole file (replace the default code) and save.
 * 3. Deploy > New deployment > type: Web app. Execute as: Me. Who has access: Anyone.
 * 4. Authorise when asked, copy the Web app URL (ends in /exec).
 * 5. Paste it into CONTACT_ENDPOINT in site/js/main.js.
 * After editing this script, use Deploy > Manage deployments > New version.
 */
// The /exec URL is public. 4 emails an hour keeps a flood under Gmail's 100 script emails a day;
// rows are cheap, so up to 60 an hour are still saved before posts are rejected.
var HOURLY_LIMIT = 4;
var ROW_HOURLY_LIMIT = 60;
var MAX = { contact: 120, message: 1000, page: 200 };

function clean_(v, max) {
  v = String(v == null ? '' : v).slice(0, max).trim();
  // a leading = + - @ tab or CR would be run as a formula by Sheets
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function valid_(c) {
  var digits = c.replace(/\D/g, '').length;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) ||
    (/^\+?[\d\s().-]+$/.test(c) && digits >= 7 && digits <= 15);
}

function reply_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.website || p.hp) return reply_(true); // honeypot (website: old cached pages): pretend success
    var raw = String(p.contact == null ? '' : p.contact).slice(0, MAX.contact).trim();
    if (!valid_(raw)) return reply_(false);

    var mail;
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var cache = CacheService.getScriptCache(), key = 'n' + Math.floor(Date.now() / 3600000);
      var count = Number(cache.get(key)) || 0;
      if (count >= ROW_HOURLY_LIMIT) return reply_(false);
      mail = count < HOURLY_LIMIT;
      cache.put(key, String(count + 1), 3600);
      var sheet = SpreadsheetApp.getActive().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(['Date', 'Contact', 'Message', 'Page', 'Status']);
      sheet.appendRow([new Date(), clean_(raw, MAX.contact), clean_(p.message, MAX.message), clean_(p.page, MAX.page), mail ? 'New' : 'New (no email)']);
    } finally {
      lock.releaseLock();
    }

    if (mail) try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Portfolio message from ' + raw.slice(0, 60),
        'Contact: ' + raw + '\n\n' + String(p.message || '').slice(0, MAX.message) + '\n\nPage: ' + String(p.page || '').slice(0, MAX.page));
    } catch (err) { /* e.g. mail quota: the row is already saved */ }
    return reply_(true);
  } catch (err) {
    return reply_(false);
  }
}
