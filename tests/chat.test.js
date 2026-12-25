// Checks the "Ask about me" answer engine (site/js/chat.js). Run from the repo root: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const localAnswer = require('../site/js/chat.js');

// question → a phrase the right answer must contain
const cases = [
  ['Hi!', 'I can answer questions'],
  ['Hey, what is SnookBill?', 'billing and club management'],
  ['What tech stack does SnookBill use?', 'billing and club management'],
  ['What is MyRentLoop built with?', 'rent, meter and bill manager'],
  ['What languages does he know?', 'Skills:'],
  ['Did he manage a team?', 'mentored a team of 3'],
  ['Where is his résumé?', 'download Manish'],
  ['Can I get his resume?', 'download Manish'],
  ['How many downloads did Saral get?', '1M+'],
  ['Any blog posts?', 'Latest post'],
  ['Is he on Twitter?', 'x.com/manish_brt'],
  ['What is his X handle?', 'x.com/manish_brt'],
  ['How can I contact him?', 'x.com/manish_brt'],
  ['What is his salary?', "isn't in Manish's resume"],
  ['What are his rates?', "isn't in Manish's resume"],
  ['Is he into politics?', "isn't in Manish's resume"],
  ['What is the capital of Peru?', "I'm not sure"],
  ['What experience does he have with Flutter?', 'Cross-platform'],
  ['Tell me about his Android experience', 'Native Android'],
  ['What are his soft skills?', 'Soft skills'],
  ['What is his work experience?', 'Career timeline'],
  ['Show me his projects', 'Client work'],
  ['What are his rates?', 'Send this question'],
  ['What is the capital of Peru?', 'Send this question'],
  ['How can I hire him?', 'Send this question'],
  ['What is the price of MyRentLoop?', 'free for up to 2 units'],
  ['How much does SnookBill cost?', '14-day free trial'],
  ['What are your rates to build an app like SnookBill?', 'Send this question'],
  ['Can he build an iOS app?', 'Android and iOS'],
  ['Does he work with Firebase?', 'Native Android'],
  ['Is he open to remote work?', 'works remotely'],
  ['Are you available for freelance work?', 'open to freelance projects'],
  ['Are you available for freelance work?', 'Send this question'],
  ['Do you take part-time or contract roles?', 'part-time or contract work'],
  ['What is his notice period?', 'ask him directly'],
  ['What are you doing now?', 'Founder & Full-stack Developer'],
  ['What time zone does he work in?', 'across time zones'],
  ['Show me his projects', 'work/saral-app/'],
  ['Where has he worked?', 'Career timeline'],
  ['Where is he from?', 'location private'],
  ['Where are you based?', 'works remotely with teams'],
];

for (const [q, want] of cases) {
  test(q, () => assert.ok(localAnswer(q).includes(want), `got: ${localAnswer(q).slice(0, 80)}`));
}

test('normal answers have no hand-off', () => assert.ok(!localAnswer('What is SnookBill?').includes('Send this question')));
test('untrusted question never appears raw', () => {
  const out = localAnswer('<img src=x onerror=alert(1)>" what\'s his rate?');
  assert.ok(out.includes('Send this question') && !out.includes('<img') && !/href="[^"]*"[^>]*"[^>]*onerror/.test(out) && !out.includes('onerror=alert'));
});
test('lone surrogate does not throw', () => assert.doesNotThrow(() => localAnswer('his rate? \ud83d')));
