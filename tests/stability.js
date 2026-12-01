// Published dailies must never change.
//  1. Compares the generator's output with the committed schedule in published.txt.
//     After an intentional change to puzzles that are not yet live, refresh it with:
//        node stability.js --update
//  2. Checks that catalog edits gated by `since` / `until` leave earlier days untouched.
const fs = require('fs');
const path = require('path');
const HARNESS = path.join(__dirname, 'harness.js');
const FIXTURE = path.join(__dirname, 'published.txt');
const START = '2026-12-01', DAYS = 120;

function fresh() { delete require.cache[require.resolve(HARNESS)]; return require(HARNESS); }
function schedule(H, n) {
  const lines = [];
  let iso = START;
  for (let i = 0; i < n; i++) {
    const t = H.getDailyTriad(iso);
    lines.push(iso + ' ' + ['easy', 'medium', 'hard', 'sunday'].filter(d => t[d]).map(d => t[d].variantKey).join(' '));
    iso = H.shiftIsoDate(iso, 1);
  }
  return lines;
}

let failed = 0;
const now = schedule(fresh(), DAYS);
if (process.argv.includes('--update')) {
  fs.writeFileSync(FIXTURE, now.join('\n') + '\n');
  console.log('published.txt rewritten (' + DAYS + ' days)');
} else {
  const want = fs.readFileSync(FIXTURE, 'utf8').trim().split('\n');
  const diff = want.findIndex((l, i) => l !== now[i]);
  if (diff >= 0) { failed++; console.log('CHANGED from ' + want[diff].slice(0, 10) + ':\n  was ' + want[diff] + '\n  now ' + now[diff]); }
  else console.log('ok   schedule matches published.txt (' + want.length + ' days)');
}

const CUT = 60, cutIso = now[CUT].slice(0, 10);
const H = fresh();
const cat = H.getScoredCatalog();
const donor = cat.find(c => c.family === 'wedge' && c.tier === 'easy');
cat.push(Object.assign({}, donor, { key: 'wedge:test-new', since: cutIso }));
cat.find(c => c.family === 'eccentric').until = cutIso;
const edited = schedule(H, DAYS);
const firstDiff = edited.findIndex((l, i) => l !== now[i]);
if (firstDiff >= 0 && firstDiff < CUT) { failed++; console.log('BAD  a since/until edit dated ' + cutIso + ' changed ' + edited[firstDiff].slice(0, 10)); }
else console.log('ok   since/until edits dated ' + cutIso + ' leave all earlier days unchanged');
process.exit(failed ? 1 : 0);
