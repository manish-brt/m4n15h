// Checks the "Ask my AI" answer engine (site/js/chat.js). Run from the repo root: node --test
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
  ['How many downloads did Saral get?', '10L+'],
  ['Any blog posts?', 'Latest post'],
  ['What is his salary?', "isn't in Manish's resume"],
  ['What are his rates?', "isn't in Manish's resume"],
  ['Is he into politics?', "isn't in Manish's resume"],
  ['What is the capital of Peru?', "I'm not sure"],
  ['What experience does he have with Flutter?', 'Cross-platform'],
  ['Tell me about his Android experience', 'Native Android'],
  ['What are his soft skills?', 'Soft skills'],
  ['What is his work experience?', 'Career timeline'],
  ['Show me his projects', 'Client work'],
];

for (const [q, want] of cases) {
  test(q, () => assert.ok(localAnswer(q).includes(want), `got: ${localAnswer(q).slice(0, 80)}`));
}
