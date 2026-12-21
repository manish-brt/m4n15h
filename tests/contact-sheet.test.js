// Checks the Google Apps Script contact handler (tools/contact-sheet.gs) with stubbed Google services. Run from the repo root: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load({ mailFails = false } = {}) {
  const rows = [], mails = [], cache = {};
  const sheet = { getLastRow: () => rows.length, appendRow: (r) => rows.push(r) };
  const ctx = {
    rows, mails, JSON, Date, String, RegExp,
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ t, setMimeType() { return this; } }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: { getActive: () => ({ getSheets: () => [sheet] }) },
    MailApp: { sendEmail: (...a) => { if (mailFails) throw new Error('quota'); mails.push(a); } },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../tools/contact-sheet.gs'), 'utf8'), ctx);
  const post = (parameter) => JSON.parse(ctx.doPost({ parameter }).t);
  return { rows, mails, post };
}

test('valid email is saved and mailed to the owner', () => {
  const { rows, mails, post } = load();
  assert.deepEqual(post({ contact: 'a@b.com', message: 'hi', page: '/' }), { ok: true });
  assert.equal(rows[0].join(), 'Date,Contact,Message,Page,Status');
  assert.equal(rows[1].slice(1).join('|'), 'a@b.com|hi|/|New');
  assert.equal(mails[0][0], 'owner@example.com');
});

test('valid phone is saved with formula protection', () => {
  const { rows, post } = load();
  assert.equal(post({ contact: '+977 980 700 0251' }).ok, true);
  assert.equal(rows[1][1], "'+977 980 700 0251");
});

test('invalid contact is rejected and not saved', () => {
  const { rows, post } = load();
  for (const c of ['', 'hello', '12345', '1234567890123456', 'a@b']) assert.equal(post({ contact: c }).ok, false);
  assert.equal(rows.length, 0);
});

test('honeypot is not saved', () => {
  const { rows, post } = load();
  assert.equal(post({ contact: 'a@b.com', website: 'spam.com' }).ok, true);
  assert.equal(rows.length, 0);
});

test('formula injection is neutralised', () => {
  const { rows, post } = load();
  post({ contact: 'a@b.com', message: '=HYPERLINK("x")', page: '@x' });
  assert.equal(rows[1][2], "'=HYPERLINK(\"x\")");
  assert.equal(rows[1][3], "'@x");
});

test('mail failure still returns ok and keeps the row', () => {
  const { rows, post } = load({ mailFails: true });
  assert.equal(post({ contact: 'a@b.com' }).ok, true);
  assert.equal(rows.length, 2);
});

test('email keeps the message as typed', () => {
  const { rows, mails, post } = load();
  post({ contact: 'a@b.com', message: '- I need an app' });
  assert.equal(rows[1][2], "'- I need an app");
  assert.ok(mails[0][2].includes('\n\n- I need an app'));
});

test('a flood stops at the hourly limit', () => {
  const { rows, mails, post } = load();
  for (let i = 0; i < 4; i++) assert.equal(post({ contact: 'a@b.com' }).ok, true);
  assert.equal(post({ contact: 'a@b.com' }).ok, false);
  assert.equal(rows.length, 5); // header + 4
  assert.equal(mails.length, 4);
});
