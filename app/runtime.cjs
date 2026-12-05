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
const cpuModels = new Set();

async function chat(id, messages, report, cancellation) {
  if (!models[id]) throw new Error('Unbekanntes Modell.');
  const timeout = AbortSignal.timeout(600000);
  const signal = cancellation ? AbortSignal.any([cancellation, timeout]) : timeout;
  let answer = '';

  async function generate(useCpu) {
    const options = { temperature: 0.1, num_ctx: 8192, num_predict: 5000 };
    if (useCpu) options.num_gpu = 0;
    const response = await call('/api/chat', {
      model: models[id].tag, messages, stream: true, keep_alive: -1, options
    }, signal);
    let completion;
    await readEvents(response, event => {
      if (event.done === true) completion = event;
      if (event.message?.content) {
        answer += event.message.content;
        report(answer);
      }
    });
    if (!completion || !answer.trim()) throw new Error('Das Modell hat keine vollständige Antwort geliefert.');
    return { text: answer.trim(), truncated: completion.done_reason === 'length' };
  }

  try {
    return await generate(cpuModels.has(id));
  } catch (error) {
    cancellation?.throwIfAborted();
    if (!/CUDA error/i.test(error.message)) throw error;
    if (!cpuModels.has(id) && !answer && !signal.aborted) {
      try {
        const result = await generate(true);
        cpuModels.add(id);
        return result;
      } catch (cpuError) {
        cancellation?.throwIfAborted();
        throw new Error('Ollama konnte das Modell nach einem CUDA-Fehler auch im CPU-Modus nicht ausführen. Bitte starte Ollama neu und versuche es erneut.', { cause: cpuError });
      }
    }
    throw new Error('Ollama hat die Antwort wegen eines CUDA-Fehlers abgebrochen. Bitte versuche es erneut.', { cause: error });
  }
}
async function warmup(id) {
  if (!(await status())[id]?.installed) return;
  const response = await call('/api/chat', {
    model: models[id].tag, messages: [], stream: false, keep_alive: -1,
    options: { num_ctx: 8192 }
  }, AbortSignal.timeout(600000));
  const result = await response.json();
  if (result.error) throw new Error(result.error);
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
  cpuModels.delete(id);
}
module.exports = { models, status, pull, chat, warmup, unload };
