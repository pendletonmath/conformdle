const H=require('./harness.js');
const cat=H.getScoredCatalog();
const byTier={easy:{},medium:{},hard:{}};
for(const c of cat){byTier[c.tier][c.family]=(byTier[c.tier][c.family]||[]).concat(c.score)}
console.log('catalog size',cat.length);
for(const t in byTier){const f=byTier[t];console.log('\n'+t.toUpperCase(),Object.keys(f).length,'families');for(const k of Object.keys(f).sort())console.log('  ',k.padEnd(14),f[k].length,'variants, scores',Math.min(...f[k]),'-',Math.max(...f[k]))}
