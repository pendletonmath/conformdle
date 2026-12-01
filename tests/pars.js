// Every catalog entry, classic problem and pinned legacy daily must be solved by its own par chain.
const H = require('./harness.js');
const puzzles = H.getScoredCatalog().map(c => c.make(c.key, c.tier)).concat(H.CLASSIC_BACKLOG, H.RUTGERS_QUALS);
let iso = '2026-11-15';
while (iso < '2026-12-01') { const t = H.getDailyTriad(iso); puzzles.push(t.easy, t.medium, t.hard); iso = H.shiftIsoDate(iso, 1); }
// Super-hard Sundays for the first year
for (let k = 0, d = '2026-11-22'; k < 53; k++, d = H.shiftIsoDate(d, 7)) { const sun = H.getDailyTriad(d).sunday; if (!sun) console.log('FAIL no Sunday puzzle on ' + d); else puzzles.push(sun); }
const bad = puzzles.filter(p => !H.verifySolution(p, p.parSteps).solved);
bad.forEach(p => console.log('FAIL ' + p.id + ' ' + p.title));
const fams = new Set(H.getScoredCatalog().map(c => c.family));
const missing = [...fams].filter(f => !H.CLASSIC_BACKLOG.some(p => p.family === f));
if (missing.length) console.log('FAIL classic backlog missing families: ' + missing.join(', '));
const sig = p => p.startDesc + ' → ' + p.targetDesc;
const quals = new Set(H.RUTGERS_QUALS.map(sig));
const overlap = H.CLASSIC_BACKLOG.filter(p => quals.has(sig(p)));
overlap.forEach(p => console.log('FAIL classic ' + p.id + ' duplicates a Rutgers qual problem'));
missing.push(...overlap.map(p => p.id));
console.log((bad.length || missing.length ? 'FAIL ' : 'ok   ') + puzzles.length + ' par solutions verified; classic covers all ' + fams.size + ' families');
process.exit(bad.length || missing.length ? 1 : 0);
