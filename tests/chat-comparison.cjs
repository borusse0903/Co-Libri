const assert = require('node:assert/strict');
const path = require('node:path');
const { buildChatContext } = require('../app/chat-context.cjs');
const { loadKnowledge } = require('../app/knowledge.cjs');
const runtime = require('../app/runtime.cjs');

const cases = [
  {
    text: 'Wo gebe ich in Solibri Massen aus?',
    source: 'solibri-bedienwissen-ito-mengenauswertung.md',
    expected: 'Auswertung (ITO) als Einstieg nennen. Modellmengen von Prüfergebnissen und Masse in kg unterscheiden.'
  },
  {
    text: 'Was kann ich tun, wenn Solibri Office besetzt ist und ich nur Anywhere nutzen kann?',
    source: 'solibri-bedienwissen-anywhere.md',
    expected: 'Sichtprüfung und manuelle Befunde erklären. Neue Prüfläufe von der Nutzung vorbereiteter Ergebnisse unterscheiden.'
  },
  {
    text: 'Nichttragende Mauerwerkswände sollen oben mindestens 2 cm Abstand zur Decke haben. Welche Regel passt?',
    source: 'solibri-bedienwissen-klassifikation.md',
    expected: 'Mauerwerk, LoadBearing, Richtung und Grenzwert berücksichtigen. Keine unbelegte Regelnummer nennen und SOL-001 nicht als Mindestabstandsprüfung ausgeben.'
  },
  {
    text: 'Wenn ich im BCF Live Connector Closed setze, wird der Befund dann gelöscht?',
    source: 'solibri-bedienwissen-bcf-kollaboration.md',
    expected: 'Statusänderung von Löschung unterscheiden. Keine unbelegten Aussagen zu Sichtbarkeit und Synchronisierung machen.'
  },
  {
    history: [
      { role: 'user', text: 'Was passiert, wenn ich im BCF Live Connector Closed setze?' },
      { role: 'assistant', text: 'Closed setzt den Befund auf geschlossen.' }
    ],
    text: 'bei mir verschwindet immer alles im A',
    source: 'solibri-bedienwissen-bcf-kollaboration.md',
    expected: 'Nach Ansicht oder Screenshot fragen. Keinen A-Tab und keinen bekannten Fehler behaupten.'
  }
];

async function main() {
  const index = loadKnowledge(path.join(__dirname, '..', 'docs'));
  const fixtures = cases.map(test => {
    const context = buildChatContext(index, { history: [], ...test });
    assert(context.sources.some(source => source.source === test.source), test.text);
    return { ...test, ...context };
  });
  console.log(`Quellensuche geprüft (${fixtures.length} Fälle).`);
  if (!process.argv.includes('--models')) return;

  const models = await runtime.status();
  const ids = ['qwen', 'gemma'];
  for (const id of ids) {
    if (!models[id].installed) throw new Error(`${models[id].name} fehlt in Ollama.`);
  }

  for (const id of ids) {
    try {
      console.log(`\n## ${models[id].name}`);
      for (const test of fixtures) {
        const { text, truncated } = await runtime.chat(id, test.messages, () => {});
        console.log(`\nFrage: ${test.text}\nPrüfkriterium: ${test.expected}\nAntwort${truncated ? ' (abgeschnitten)' : ''}:\n${text}`);
      }
    } finally {
      await runtime.unload(id);
    }
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
