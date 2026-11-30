// Loads the pure math / generator / verifier sections of index.html into Node.
const fs = require('fs');
const path = process.env.CONFORMDLE_HTML || require('path').join(__dirname, '..', 'index.html');
const src = fs.readFileSync(path, 'utf8');
function slice(a, b) {
  const i = src.indexOf(a), j = src.indexOf(b);
  if (i < 0 || j < 0) throw new Error('marker missing ' + a + ' / ' + b);
  return src.slice(src.lastIndexOf('/*', i), src.lastIndexOf('/*', j));
}
const code = slice('1. COMPLEX ARITHMETIC', '7. STORAGE & STATE') +
             slice('8. AUTOMATIC VERIFICATION', '9. HIGH-DPI');
const get = new Function(code + '\nreturn function (n) { return eval(n); };')();
module.exports = new Proxy({}, { get: (_, n) => get(n) });
