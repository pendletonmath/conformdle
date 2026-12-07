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
// Rutgers Spring 2024 II#4 (crescent onto a π/3 wedge) and Fall 2024 #2 (slit plane onto a 4π strip).
const rq=(id)=>H.RUTGERS_QUALS.find(q=>q.id===id);
const cres=rq('r_S24_4'), slit=rq('r_F24_2');
cases.push(['S24 crescent par',cres,cres.parSteps,true]);
cases.push(['S24 crescent, corners swapped',cres,[M('1','-1/2-(sqrt(3)/2)*i','1','-1/2+(sqrt(3)/2)*i')],false]);
cases.push(['S24 crescent, corner slightly off',cres,[M('1','-1/2+0.85*i','1','-1/2-0.85*i')],false]);
cases.push(['F24 slit par',slit,slit.parSteps,true]);
cases.push(['F24 slit, shift/rotate/Log/scale/shift',slit,[{type:'translate',b:'-i'},{type:'rotscale',scale:'1',angle:'-pi/2'},{type:'log'},{type:'rotscale',scale:'2',angle:'0'},{type:'translate',b:'pi*i'}],true]);
cases.push(['F24 slit, missing the final shift',slit,[M('-i','-1','0','1'),{type:'log'},{type:'rotscale',scale:'2',angle:'0'}],false]);
cases.push(['F24 slit, scale 1.9',slit,[M('-i','-1','0','1'),{type:'log'},M('1.9','pi*i','0','1')],false]);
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
// Onto ℂ (Fall 2023): folding allowed, but every point must be reached, including zero-area misses.
const onto=H.RUTGERS_QUALS.find(q=>q.id==='r_F23_3'), P=a=>({type:'power',alpha:a}), UHP=M('i','i','-1','1');
cases.push(['onto par 2z/(1-z), z^2',onto,onto.parSteps,true]);
cases.push(['onto z/(1-z), z^2',onto,[M('1','0','-1','1'),P('2')],true]);
cases.push(['onto UHP, z^3, Joukowsky',onto,[UHP,P('3'),{type:'joukowsky'}],true]);
cases.push(['onto UHP, Log, 3, exp, Joukowsky',onto,[UHP,{type:'log'},{type:'rotscale',scale:'3',angle:'0'},{type:'exp',k:'1'},{type:'joukowsky'}],true]);
cases.push(['onto UHP, z^2 misses [0,inf)',onto,[UHP,P('2')],false]);
cases.push(['onto RHP, z^2 misses (-inf,0]',onto,[M('1','1','-1','1'),P('2')],false]);
cases.push(['onto UHP, z^3 misses 0',onto,[UHP,P('3')],false]);
cases.push(['onto UHP, z^3, +5 misses 5',onto,[UHP,P('3'),{type:'translate',b:'5'}],false]);
cases.push(['onto UHP, Log, 3, exp misses 0',onto,[UHP,{type:'log'},{type:'rotscale',scale:'3',angle:'0'},{type:'exp',k:'1'}],false]);
cases.push(['onto UHP, z^3, 1/z misses 0',onto,[UHP,P('3'),P('-1')],false]);
let bad=0;
for(const [name,p,steps,expect] of cases){const r=H.verifySolution(p,steps);const ok=r.solved===expect;if(!ok)bad++;console.log((ok?'ok  ':'BAD ')+name.padEnd(36),'solved='+r.solved,'err='+(r.boundaryErr===undefined?'-':r.boundaryErr.toExponential(1)),'iou='+r.iou.toFixed(3))}
console.log(bad?bad+' unexpected':'all as expected');
