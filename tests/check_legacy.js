const H = require('./harness.js');
const p = H.buildEccentricAnnulusPuzzle('x','t','hard',3);
const mk = (a,b,c,d)=>[{type:'mobius',a,b,c,d}];
console.log('par 1/3:', H.verifySolution(p, mk('1','-1/3','-1/3','1')).solved);
console.log('0.3   :', H.verifySolution(p, mk('1','-0.3','-0.3','1')));
console.log('0.333 :', H.verifySolution(p, mk('1','-0.333','-0.333','1')).solved);
let bad = 0, n = 0;
for (const c of H.CLASSIC_BACKLOG) { n++; if (!H.verifySolution(c, c.parSteps).solved) { bad++; console.log('classic fail', c.id, c.title); } }
let iso = '2026-11-15';
for (let i = 0; i < 60; i++) {
  const t = H.getDailyTriad(iso);
  for (const d of ['easy','medium','hard']) { n++; if (!H.verifySolution(t[d], t[d].parSteps).solved) { bad++; console.log('daily fail', iso, d, t[d].title); } }
  iso = H.shiftIsoDate(iso, 1);
}
console.log('checked', n, 'failed', bad);
