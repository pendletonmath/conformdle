const B=require('./harness.js');
const cases=[];
for (const t of ['disk','uhp','rhp','stripPi']) for (const c of [[0,0,1],[0,0,2],[1,0,1],[0,1,1],[1,1,1]]) cases.push(B.buildDiskExteriorPuzzle('x','ext','h',c[0],c[1],c[2],t));
for (const t of ['rhp','uhp','disk','q1','stripPi']) for (const s of [[-1,1,false],[0,1,false],[0,2,false],[-1,1,true],[0,1,true],[-2,0,true]]) cases.push(B.buildSlitExteriorPuzzle('x','slit','h',s[0],s[1],s[2],t));
for (const t of ['rhp','uhp','disk','q1','stripPi']) for (const s of [1,2]) for (const up of [false,true]) cases.push(B.buildParabolaPuzzle('x','par','h',s,up,t));
for (const t of ['uhp','rhp','disk','q1','stripPi']) for (const v of ['cap60','cap120','lune60','lune90','notch60']) cases.push(B.buildCircularWedgePuzzle('x','cw '+v,'h',v,t));
const S2='sqrt(2)';
for (const sp of [
 {r0:2,r1:4,r0Label:'2',r1Label:'4',rotNum:0,rotDen:1,n:1,scaleExpr:'1/4'},
 {r0:1,r1:Math.SQRT2,r0Label:'1',r1Label:'√2',rotNum:0,rotDen:1,n:2,scaleExpr:'1/2'},
 {r0:1,r1:Math.SQRT2,r0Label:'1',r1Label:'√2',rotNum:1,rotDen:2,n:2,scaleExpr:'1/2'},
 {r0:0.5,r1:1,r0Label:'1/2',r1Label:'1',rotNum:1,rotDen:1,n:1,scaleExpr:'1'},
 {r0:1,r1:Math.cbrt(2),r0Label:'1',r1Label:'∛2',rotNum:0,rotDen:1,n:3,scaleExpr:'1/2'},
]) cases.push(B.buildAnnularSectorPuzzle('x','as','h',sp));
let bad=0;
for (const c of cases){const r=B.verifySolution(c,c.parSteps); if(!r.solved){bad++;console.log('FAIL',c.family,c.startDesc,'->',c.targetDesc,JSON.stringify({h:r.holomorphicOk,i:r.injectiveOk,s:r.surjectiveOk,b:r.boundaryErr,iou:r.iou.toFixed(3)}),r.note)}}
console.log(cases.length,'cases',bad,'failed');
