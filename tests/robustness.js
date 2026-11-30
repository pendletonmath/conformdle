const H=require('./harness.js');
const M=(a,b,c,d)=>({type:'mobius',a,b,c,d});
const ecc=H.buildEccentricAnnulusPuzzle('x','t','hard',3);
const cases=[
 ['ecc par',ecc,[M('1','-1/3','-1/3','1')],true],
 ['ecc rotated',ecc,[M('-3','1','-1','3')],true],
 ['ecc boundary-swapping automorphism',ecc,[M('-1','3','9','-3')],true],
 ['ecc 0.3 (user report)',ecc,[M('1','-0.3','-0.3','1')],false],
 ['ecc 0.35',ecc,[M('1','-0.35','-0.35','1')],false],
];
const disk=H.buildDiskPuzzle('x','t','c',0,0,1,'0','uhp');
cases.push(['disk alt Cayley',disk,[M('i','i','-1','1')],true]);
cases.push(['disk slightly off',disk,[M('i','i','-1','1.05')],false]);
const wedge=H.buildWedgePuzzle('x','t','c',2,0,1,'uhp');
cases.push(['quadrant z^2',wedge,[{type:'power',alpha:'2'}],true]);
cases.push(['quadrant z^1.95',wedge,[{type:'power',alpha:'1.95'}],false]);
const strip=H.buildStripPuzzle('x','t','c',0,Math.PI,'π','pi',false,'uhp');
cases.push(['strip e^z',strip,[{type:'exp',k:'1'}],true]);
cases.push(['strip e^(0.97z)',strip,[{type:'exp',k:'0.97'}],false]);
const hp=H.buildHalfPlaneMinusDiskPuzzle('x','t','h',2);
cases.push(['hp-disk par',hp,hp.parSteps,true]);
cases.push(['hp-disk wrong point',hp,[M('1','-1.1*i','1','1.1*i')],false]);
const lune=H.buildOrthogonalLunePuzzle('x','t','c',0,'uhp');
cases.push(['lune par',lune,lune.parSteps,true]);
let bad=0;
for(const [name,p,steps,expect] of cases){const r=H.verifySolution(p,steps);const ok=r.solved===expect;if(!ok)bad++;console.log((ok?'ok  ':'BAD ')+name.padEnd(36),'solved='+r.solved,'err='+(r.boundaryErr===undefined?'-':r.boundaryErr.toExponential(1)),'iou='+r.iou.toFixed(3))}
console.log(bad?bad+' unexpected':'all as expected');
