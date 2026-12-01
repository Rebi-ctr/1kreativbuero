const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

test('Feedback folgt der Abspielposition auch nach Vor- und Zurückspringen', () => {
  const events = {};
  const audio = { currentTime: 0, addEventListener(name, fn) { events[name] = fn; } };
  const caption = { textContent: '' };
  const context = vm.createContext({ document: { querySelector: selector => selector === '.voice-caption' ? caption : audio } });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../wiriehorn.js'), 'utf8'), context);
  vm.runInContext('setupWiriehornFeedback()', context);
  audio.currentTime = 28;
  events.timeupdate();
  assert.equal(caption.textContent, 'Entstanden ist');
  events.pause();
  assert.equal(caption.textContent, 'Entstanden ist');
  audio.currentTime = 29.6;
  events.timeupdate();
  assert.equal(caption.textContent, 'Entstanden ist eine Karte, die lebt.');
  audio.currentTime = 1;
  events.seeked();
  assert.match(caption.textContent, /^Als Geschäftsführer/);
  audio.currentTime = 45.44;
  events.ended();
  assert.match(caption.textContent, /persönliche Zusammenarbeit/);
});
