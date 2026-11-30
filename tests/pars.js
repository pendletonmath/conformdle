// Every catalog entry, classic problem and pinned legacy daily must be solved by its own par chain.
const H = require('./harness.js');
const puzzles = H.getScoredCatalog().map(c => c.make(c.key, c.tier)).concat(H.CLASSIC_BACKLOG);
let iso = '2026-11-15';
while (iso < '2026-12-01') { const t = H.getDailyTriad(iso); puzzles.push(t.easy, t.medium, t.hard); iso = H.shiftIsoDate(iso, 1); }
const bad = puzzles.filter(p => !H.verifySolution(p, p.parSteps).solved);
bad.forEach(p => console.log('FAIL ' + p.id + ' ' + p.title));
const fams = new Set(H.getScoredCatalog().map(c => c.family));
const missing = [...fams].filter(f => !H.CLASSIC_BACKLOG.some(p => p.family === f));
if (missing.length) console.log('FAIL classic backlog missing families: ' + missing.join(', '));
console.log((bad.length || missing.length ? 'FAIL ' : 'ok   ') + puzzles.length + ' par solutions verified; classic covers all ' + fams.size + ' families');
process.exit(bad.length || missing.length ? 1 : 0);
