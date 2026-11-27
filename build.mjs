// Builds dist/: copies index.html and generates the two word lists from SCOWL (wordlist-english).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const dir = require.resolve('wordlist-english/package.json').replace(/package\.json$/, '');
const load = levels => {
  const s = new Set();
  for (const v of ['english', 'american']) for (const l of levels)
    for (const w of JSON.parse(readFileSync(`${dir}${v}-words-${l}.json`, 'utf8')))
      if (/^[a-z]{2,15}$/.test(w)) s.add(w);
  return s;
};
const TWOS = new Set('aa ab ad ae ag ah ai al am an ar as at aw ax ay ba be bi bo by da de do ed ef eh el em en er es ew ex fa fe go gu ha he hi hm ho id if in is it jo ka ki la li lo ma me mi mm mo mu my na ne no nu od oe of oh oi ok om on op or os ow ox oy pa pe pi po qi re sh si so ta te ti to uh um un up us ut we wo xi xu ya ye yo za'.split(' '));
const FAMILIAR = 'am an as at be by do go he hi if in is it me my no of oh on or ox so to up us we'.split(' ');
const full = load([10, 20, 35, 40, 50, 55, 60, 70]);
for (const w of TWOS) full.add(w);
const words = [...full].filter(w => w.length > 2 || TWOS.has(w)).sort();
const common = [...new Set([...load([10, 20, 35, 40])].filter(w => w.length > 2).concat(FAMILIAR))]
  .filter(w => w.length <= 9).sort();
mkdirSync('dist', { recursive: true });
copyFileSync('index.html', 'dist/index.html');
writeFileSync('dist/words.txt', words.join('\n'));
writeFileSync('dist/common.txt', common.join('\n'));
console.log(`words.txt ${words.length}, common.txt ${common.length}`);
