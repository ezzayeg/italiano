import fs from 'fs';
import vm from 'vm';

const src = fs.readFileSync(new URL('../content.js', import.meta.url), 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src + '\n;globalThis.CONTENT = CONTENT;', ctx);
const C = ctx.CONTENT;

const items = [];
const seen = new Set();
function add(id, text) {
  if (seen.has(id)) throw new Error('duplicate audio id: ' + id);
  seen.add(id);
  items.push({ id, text });
}
C.vocab.forEach(v => add('w_' + v.id, v.it));
C.lessons.forEach(l => {
  let n = 0;
  l.rules.forEach(r => r.ex.forEach(e => { n++; add('lx_' + l.id + '_' + n, e.it); }));
});
C.dialogues.forEach(d => d.lines.forEach((ln, i) => add('dl_' + d.id + '_' + (i + 1), ln.it)));
C.phrases.forEach(p => add('ph_' + p.id, p.it));

const build = process.env.BUILD || '2026-12-13.1';
const manifest = {
  app: C.meta.app,
  level: C.meta.level,
  build,
  note: 'كل جملة إيطالية محتاجة نطق. الملف المتوقع: audio/<id>.mp3 — ولو مش موجود التطبيق بيستخدم نطق المتصفح.',
  count: items.length,
  items
};
const mjson = JSON.stringify(manifest, null, 1) + '\n';
fs.writeFileSync(new URL('../manifest.json', import.meta.url), mjson);
fs.mkdirSync(new URL('../audio/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../audio/manifest.json', import.meta.url), mjson);
fs.writeFileSync(new URL('../version.json', import.meta.url), JSON.stringify({ build, date: new Date().toISOString().slice(0, 10) }, null, 1) + '\n');

const byKind = {
  vocab_words: C.vocab.length,
  lesson_examples: C.lessons.reduce((a, l) => a + l.rules.reduce((b, r) => b + r.ex.length, 0), 0),
  dialogue_lines: C.dialogues.reduce((a, d) => a + d.lines.length, 0),
  phrases: C.phrases.length
};
console.log(JSON.stringify({ build, total: items.length, byKind }, null, 1));
