const path = require('node:path');
const fs = require('node:fs/promises');
const { Worker } = require('node:worker_threads');

const cache = new Map();

async function readModel(file) {
  if (typeof file !== 'string' || path.extname(file).toLowerCase() !== '.ifc') {
    throw new Error('Bitte wähle eine IFC-Datei.');
  }
  const stat = await fs.stat(file);
  if (!stat.isFile()) throw new Error('Bitte wähle eine IFC-Datei.');
  const key = JSON.stringify([file, stat.size, stat.mtimeMs]);
  const cached = cache.get(file);
  if (cached?.key === key) return cached.result;
  const result = new Promise((resolve, reject) => {
    const root = path.dirname(__dirname);
    const workerDir = path.extname(root) === '.asar' ? path.join(root + '.unpacked', 'app') : __dirname;
    const workerPath = path.join(workerDir, 'ifc-worker.cjs');
    const worker = new Worker(workerPath, { workerData: file });
    worker.once('message', ({ model, error }) => error ? reject(new Error(error)) : resolve(model));
    worker.once('error', reject);
    worker.once('exit', code => reject(new Error('Die IFC konnte nicht gelesen werden (Code ' + code + ').')));
  });
  const entry = { key, result };
  cache.set(file, entry);
  if (cache.size > 4) cache.delete(cache.keys().next().value);
  result.catch(() => { if (cache.get(file) === entry) cache.delete(file); });
  return result;
}

function modelExcerpt(model, question) {
  const terms = question.toLowerCase().match(/[\p{L}\p{N}_]+/gu) ?? [];
  const aliases = [
    [/w[aä]nd|wand/i, 'ifcwall'], [/st[üu]tz|s[äa]ul/i, 'ifccolumn'], [/deck/i, 'ifcslab'],
    [/t[üu]r/i, 'ifcdoor'], [/fenster/i, 'ifcwindow'], [/tragf[aä]hig|tragend/i, 'loadbearing'],
    [/raum|r[äa]um/i, 'ifcspace'], [/[öo]ffnung|aussparung/i, 'ifcopeningelement']
  ];
  for (const [pattern, term] of aliases) if (pattern.test(question)) terms.push(term);
  const score = value => terms.reduce((sum, term) =>
    sum + Number(term.length >= 4 && value.toLowerCase().includes(term)), 0);
  const catalog = model.classes.map(({ entity, count }) => [entity, count]);
  const classes = [...model.classes]
    .sort((a, b) => score(b.entity) - score(a.entity) || b.count - a.count)
    .slice(0, 5).map(entry => ({
      ...entry, materials: entry.materials.slice(0, 12),
      properties: [...entry.properties].sort((a, b) =>
        score(b.name + ' ' + b.set) - score(a.name + ' ' + a.set)).slice(0, 12)
    }));
  return { schema: model.schema, catalog: catalog.slice(0, 70), classes };
}

module.exports = { readModel, modelExcerpt };
