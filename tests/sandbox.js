// Sandbox domains: every kind builds with defaults and with random parameters,
// boundary curves stay off the open domain, and the target-free verifier behaves.
const H = require('./harness.js');
const D = H.SANDBOX_DOMAINS, build = H.buildSandboxPuzzle, verify = H.verifySolution;
let fails = 0;
const fail = (m) => { fails++; console.log('FAIL', m); };
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (const d of D) {
  for (let trial = 0; trial < 25; trial++) {
    const params = {};
    if (trial) d.params.forEach((q) => {
      params[q[0]] = Array.isArray(q[2]) ? q[2][Math.floor(rnd() * q[2].length)][0]
        : Math.round((q[2] + rnd() * (q[3] - q[2])) / q[4]) * q[4];
    });
    const p = build(d.key, params);
    if (p.error) { if (!trial) fail(d.key + ' defaults invalid'); continue; }
    if (typeof p.startDesc !== 'string' || /NaN|undefined/.test(p.startDesc)) fail(d.key + ' desc ' + p.startDesc);
    let onBoundaryInside = 0, n = 0;
    p.startCurves.forEach((c) => {
      for (let i = 1; i < 40; i++) {
        const q = c.fn(c.tMin + (c.tMax - c.tMin) * i / 40);
        if (Math.hypot(q[0], q[1]) > 50) continue;
        n++;
        // nudge slightly so two-sided slit copies (offset 1e-5) count as boundary too
        if (H.isStrictlyInStart(p, q[0], q[1])) onBoundaryInside++;
      }
    });
    if (onBoundaryInside > 0) fail(d.key + ' ' + JSON.stringify(params) + ' boundary samples strictly inside: ' + onBoundaryInside + '/' + n);
    const vc = p.startViewport;
    if (![vc.cx, vc.cy, vc.scale].every(Number.isFinite)) fail(d.key + ' bad viewport');
  }
}
// Verifier on target-free puzzles: z² folds the centred disk, Log of a disk round 0 is not holomorphic.
const disk = build('disk', {});
const sq = verify(disk, [{ type: 'power', alpha: '2' }]);
if (sq.injectiveOk || !sq.holomorphicOk || sq.solved) fail('z² on 𝔻 should fold, stay holomorphic, never "solve"');
const lg = verify(disk, [{ type: 'log' }]);
if (lg.holomorphicOk) fail('Log on 𝔻 should fail holomorphy');
const ok = verify(build('wedge', {}), [{ type: 'power', alpha: '2' }]);
if (!ok.holomorphicOk || !ok.injectiveOk || ok.solved) fail('z² on the quadrant should be clean and unscored');
console.log(fails ? fails + ' sandbox failures' : 'ok   sandbox: ' + D.length + ' domain kinds × 25 parameter sets, verifier checks');
process.exit(fails ? 1 : 0);
