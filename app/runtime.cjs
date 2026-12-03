const models = {
  qwen: { name: 'Qwen3-VL-8B-Instruct', tag: 'qwen3-vl:8b-instruct-q4_K_M', size: 'ca. 5–7 GB' },
  gemma: { name: 'Gemma 3 12B IT', tag: 'gemma3:12b-it-q4_K_M', size: 'ca. 8–9 GB' }
};
const endpoint = 'http://127.0.0.1:11434';
async function call(route, data, signal) {
  let response;
  try {
    response = await fetch(endpoint + route, {
      method: data ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json' },
      body: data ? JSON.stringify(data) : undefined, signal
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error('Ollama ist nicht erreichbar. Installiere und starte Ollama und versuche es erneut.');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'Ollama meldet HTTP ' + response.status);
  }
  return response;
}
async function status() {
  const data = await (await call('/api/tags', null, AbortSignal.timeout(2500))).json();
  return Object.fromEntries(Object.entries(models).map(([id, model]) => [
    id, { ...model, installed: data.models.some(item => item.name === model.tag) }
  ]));
}
async function pull(id, report, signal) {
  if (!models[id]) throw new Error('Unbekanntes Modell.');
  const response = await call('/api/pull', { model: models[id].tag, stream: true }, signal);
  const decoder = new TextDecoder();
  let buffer = '';
  let finished = false;
  function consume(line) {
    if (!line.trim()) return;
    const event = JSON.parse(line);
    if (event.error) throw new Error(event.error);
    finished ||= event.status === 'success';
    report(event);
  }
  for await (const chunk of response.body) {
    buffer += decoder.decode(chunk, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    lines.forEach(consume);
  }
  consume(buffer + decoder.decode());
  if (!finished) throw new Error('Der Modelldownload wurde unterbrochen.');
}
async function chat(id, messages) {
  if (!models[id]) throw new Error('Unbekanntes Modell.');
  const response = await call('/api/chat', {
    model: models[id].tag, messages, stream: false, keep_alive: 0,
    options: { temperature: 0.1, num_ctx: 8192, num_predict: 900 }
  }, AbortSignal.timeout(600000));
  const result = await response.json();
  if (!result.message?.content?.trim()) throw new Error('Das Modell hat keine Antwort geliefert.');
  return result.message.content.trim();
}
module.exports = { models, status, pull, chat };
