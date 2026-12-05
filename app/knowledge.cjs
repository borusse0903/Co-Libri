const fs = require('node:fs');
const path = require('node:path');

const stopWords = new Set('aber auch eine einen einer eines einem habe hast kann kannte können konnte muss soll dass diese dieser dieses damit dabei dann dort hier oder und nur bleibt welche welcher welches zwischen für über unter aus wird werden sind steht sich kann bei vom zum zur noch wie ich was wo wann gebe jeder'.split(' '));

function words(text) {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map(word =>
    word.replace(/(toleranz|klassifikation)en$/, '$1')
        .replace(/^psets$/, 'pset')
        .replace(/(horizontal|vertikal)(e|en|er|es)$/, '$1'));
}

function loadKnowledge(root) {
  const index = JSON.parse(fs.readFileSync(path.join(root, 'solibri-wissensindex.json'), 'utf8'));
  const documents = [...index.documents, ...index.technical_context.paths
    .filter(file => file.endsWith('.md')).map(file => ({ path: file, source_type: 'technical_analysis' }))];
  const web = fs.readFileSync(path.join(root, index.web.records), 'utf8').trim().split('\n').map(line => {
    const row = JSON.parse(line);
    const scope = index.web.source_scopes[row.source_id] ?? {};
    return {
      title: row.question, source: row.source_url,
      meta: [row.source_type, row.topic, row.retrieved, scope.release_version, scope.release_period, scope.scope].filter(Boolean).join(' · '),
      text: row.text
    };
  });
  const local = documents.flatMap(doc => {
    const input = fs.readFileSync(path.join(root, doc.path), 'utf8');
    const parts = input.split(/(?=^#{1,6} )/m).filter(part => part.trim());
    const context = parts[0].split('\n').slice(0, 4).join(' ').slice(0, 400);
    return parts.flatMap(part => {
      const [heading, ...lines] = part.trim().split('\n');
      const body = lines.join('\n').trim();
      return body.match(/[\s\S]{1,2500}(?:\s|$)/g)?.map(text => ({
        title: heading.replace(/^#+ /, ''), source: doc.path,
        meta: [doc.source_type, doc.solibri_build, ...(doc.topics ?? [])].filter(Boolean).join(' · '),
        text: context + '\n' + text
      })) ?? [];
    });
  });
  return [...web, ...local].map(entry => ({
    ...entry,
    titleWords: new Set(words(entry.title + ' ' + entry.meta)),
    bodyWords: new Set(words(entry.text))
  }));
}

function retrieve(index, question) {
  const aliases = /\b(?:massen|mengen|massenauswertung|mengenauswertung|ito)\b/i.test(question)
    ? ' Mengenauswertung Massenauswertung Information Takeoff'
    : '';
  const terms = [...new Set(words(question + aliases).filter(word => (word.length > 3 || /^(aia|bap|bcf|bim|cde|ids|ifc|ito|mvd|qto)$/.test(word) || /^\d{3}$/.test(word)) && !stopWords.has(word)))];
  const definitionQuestion = /\b(?:was (?:ist|sind|bedeutet|heißt)|wofür steht|definition|definiere)\b/i.test(question);
  const weights = terms.map(term => {
    const frequency = index.filter(row => row.bodyWords.has(term) || row.titleWords.has(term)).length;
    return [term, Math.log(1 + index.length / (1 + frequency))];
  });
  return index.map(entry => ({
    entry,
    score: (definitionQuestion && entry.meta.includes('bim_glossary') ? 1.5 : entry.meta.includes('local_observation') ? 1.15 : 1) * weights.reduce((sum, [term, weight]) => {
      return sum + weight * (entry.titleWords.has(term) * 2 + entry.bodyWords.has(term));
    }, 0)
  })).filter(row => row.score > 0).sort((a, b) => b.score - a.score).slice(0, 6)
    .map(({ entry: { title, source, meta, text } }) => ({ title, source, meta, text }));
}

module.exports = { loadKnowledge, retrieve };
