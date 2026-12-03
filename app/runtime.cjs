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
    const unavailable = new Error('Ollama ist nicht erreichbar. Installiere und starte Ollama und versuche es erneut.', { cause: error });
    unavailable.code = 'OLLAMA_UNAVAILABLE';
    throw unavailable;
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
  let finished = false;
  await readEvents(response, event => {
    finished ||= event.status === 'success';
    report(event);
  });
  if (!finished) throw new Error('Der Modelldownload wurde unterbrochen.');
}
async function readEvents(response, report) {
  const decoder = new TextDecoder();
  let buffer = '';
  function consume(line) {
    if (!line.trim()) return;
    const event = JSON.parse(line);
    if (event.error) throw new Error(event.error);
    report(event);
  }
  for await (const chunk of response.body) {
    buffer += decoder.decode(chunk, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    lines.forEach(consume);
  }
  consume(buffer + decoder.decode());
}
async function chat(id, messages, report) {
  if (!models[id]) throw new Error('Unbekanntes Modell.');
  const response = await call('/api/chat', {
    model: models[id].tag, messages, stream: true, keep_alive: -1,
    options: { temperature: 0.1, num_ctx: 8192, num_predict: 450 }
  }, AbortSignal.timeout(600000));
  let answer = '';
  let finished = false;
  await readEvents(response, event => {
    finished ||= event.done === true;
    if (event.message?.content) {
      answer += event.message.content;
      report(answer);
    }
  });
  if (!finished || !answer.trim()) throw new Error('Das Modell hat keine vollständige Antwort geliefert.');
  return answer.trim();
}
async function unload(id) {
  if (!models[id]) throw new Error('Unbekanntes Modell.');
  const model = models[id].tag;
  const running = await call('/api/ps', null, AbortSignal.timeout(2500))
    .then(response => response.json())
    .catch(error => {
      if (error.code === 'OLLAMA_UNAVAILABLE' && error.cause?.cause?.code === 'ECONNREFUSED') {
        return { models: [] };
      }
      throw error;
    });
  if (running.models.some(item => item.name === model || item.model === model)) {
    await (await call('/api/chat', { model, messages: [], keep_alive: 0, stream: false }, AbortSignal.timeout(30000))).json();
  }
}
module.exports = { models, status, pull, chat, unload };
