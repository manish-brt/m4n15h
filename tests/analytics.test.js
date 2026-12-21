// Checks which links count as contact taps (site/js/analytics.js). Run from the repo root: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const eventFor = require('../site/js/analytics.js');

const cases = [
  ['https://wa.me/919565408829?text=Hi', 'whatsapp'],
  ['mailto:someone@example.com?subject=Hi', 'email'],
  ['tel:+10000000000', 'call'],
  ['https://www.manishagrawal.com.np/assets/Manish-Agrawal-Resume.pdf', 'resume-download'],
  ['https://snookbill.com/', null],
  ['https://www.manishagrawal.com.np/blog/', null],
];
for (const [href, want] of cases) test(href, () => assert.equal(eventFor(href), want));
