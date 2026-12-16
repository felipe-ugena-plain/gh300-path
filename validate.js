// Valida el contenido: node validate.js
const fs = require('fs'), path = require('path'), C = path.join(__dirname, 'content');
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
const idx = JSON.parse(fs.readFileSync(path.join(C, 'index.json'))); let errs = [], n = 0;
const chk = (id, q) => {
  n++; if (!q.q || !q.e) errs.push(id + ': falta q o e');
  const ok = { mc: () => q.a >= 0 && q.a < q.o.length, multi: () => q.a.length && q.a.every(x => x >= 0 && x < q.o.length), tf: () => typeof q.a === 'boolean',
    order: () => q.o.length > 2, match: () => q.p.length >= 2 && q.p.every(p => p.length === 2), fill: () => Array.isArray(q.a) && q.a.length }[q.t];
  if (!ok || !ok()) errs.push(id + ': tipo o respuesta no válidos');
};
for (const d of idx.domains) for (const m of d.modules) if (m.status === 'ready' || m.status === 'legacy') {
  const mdf = path.join(C, 'modules', m.id + '.md'), js = path.join(C, 'modules', m.id + '.json');
  const heads = new Set((fs.readFileSync(mdf, 'utf8').match(/^#{1,4}\s+.*$/gm) || []).map(h => slug(h.replace(/^#+\s+/, ''))));
  JSON.parse(fs.readFileSync(js)).forEach((q, i) => { chk(`${m.id}-${i}`, q); if (!q.tema) errs.push(`${m.id}-${i}: falta tema`); if (q.ref && !heads.has(q.ref)) errs.push(`${m.id}-${i}: ref "${q.ref}" no existe en la lectura`); });
}
const bank = JSON.parse(fs.readFileSync(path.join(C, 'bank-en.json')));
Object.entries(bank).forEach(([d, u]) => u.q.forEach((q, i) => chk(`en-${d}-${i}`, q)));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); } console.log('OK', n, 'preguntas');
