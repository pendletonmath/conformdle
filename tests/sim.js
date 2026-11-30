const H=require('./harness.js');
let iso='2026-12-01', bad=0, rows=[], last={easy:[],medium:[],hard:[]}, repeats=0, order=0;
const t0=Date.now();
const famCount={easy:{},medium:{},hard:{}};
for(let d=0;d<120;d++){
  const t=H.getDailyTriad(iso);
  const r=[iso];
  for(const k of ['easy','medium','hard']){
    const p=t[k]; if(!p){console.log('MISSING',iso,k);bad++;continue}
    if(!H.verifySolution(p,p.parSteps).solved){bad++;console.log('FAIL',iso,k,p.title)}
    famCount[k][p.family]=(famCount[k][p.family]||0)+1;
    if(last[k].slice(-3).includes(p.family)) repeats++;
    last[k].push(p.family);
    r.push(`${p.title} [${p.rating}, par ${p.par}]`);
  }
  if(!(t.easy.rating<t.medium.rating&&t.medium.rating<t.hard.rating)) order++;
  if(new Set([t.easy.family,t.medium.family,t.hard.family]).size<3) console.log('same-day family dup',iso);
  rows.push(r.join(' | '));
  iso=H.shiftIsoDate(iso,1);
}
console.log(rows.slice(0,21).join('\n'));
console.log('\nfailures',bad,'order violations',order,'family repeats within 3 days (same tier)',repeats,'time ms',Date.now()-t0);
for(const k in famCount) console.log(k, JSON.stringify(famCount[k]));
