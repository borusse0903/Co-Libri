const api = window.colibri;
const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(element => [element.id, element]));
let state = { selected: 'qwen', current: null, chats: [] };
let attachment;
let pending = null;
let switchingModel = false;
let partialAnswer = '';
let downloading = false;
let canceled = false;
let modelStatus = {};
const models = {
  qwen: { name: 'Qwen3-VL-8B-Instruct', size: 'ca. 5–7 GB' },
  gemma: { name: 'Gemma 3 12B IT', size: 'ca. 8–9 GB' }
};
function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}
function error(message = '') {
  ui.error.textContent = message;
  ui.error.hidden = !message;
}
function save() { api.save(state).catch(e => error(e.message)); }
function current() { return state.chats.find(chat => chat.id === state.current); }
function setAttachment(value) {
  attachment = value;
  ui.attachment.hidden = !value;
  ui.attachment.textContent = value ? value.name + ' ×' : '';
}
function renderAnswer(bubble, text, streaming = false) {
  function inline(element, value, incomplete) {
    const parts = value.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    for (const [index, part] of parts.entries()) {
      if (index % 2) {
        if (part.startsWith('**')) element.append(node('strong', '', part.slice(2, -2)));
        else element.append(part.slice(1, -1));
      } else if (incomplete && index === parts.length - 1) {
        const openBold = /\*\*([^*]*)\*?$/.exec(part);
        if (openBold) {
          element.append(part.slice(0, openBold.index));
          if (openBold[1]) element.append(node('strong', '', openBold[1]));
        } else {
          element.append(part.replace(/`([^`]*)$|\*$/, '$1'));
        }
      } else {
        element.append(part);
      }
    }
  }

  bubble.replaceChildren();
  bubble.classList.add('formatted-answer');
  let list;
  const lines = text.split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    const incomplete = streaming && index === lines.length - 1;
    const trimmed = line.trim();
    if (!trimmed || /^[-*_]{3,}$/.test(trimmed)) {
      list = null;
      continue;
    }
    const item = /^(?:(\d+)\.|[-*•])\s+(.+)$/.exec(trimmed);
    if (item) {
      const tag = item[1] ? 'OL' : 'UL';
      if (list?.tagName !== tag) {
        list = node(tag.toLowerCase());
        if (item[1]) list.start = Number(item[1]);
        bubble.append(list);
      }
      const entry = node('li');
      inline(entry, item[2], incomplete);
      list.append(entry);
    } else {
      list = null;
      const heading = /^#{1,6}\s+(.+)$/.exec(trimmed);
      const paragraph = node(heading ? 'h3' : 'p');
      inline(paragraph, heading ? heading[1] : trimmed.replace(/^>\s*/, ''), incomplete);
      bubble.append(paragraph);
    }
  }
}

function addMessage(message, offerQuickReply = false) {
  const row = node('article', 'message ' + message.role);
  if (message.role === 'assistant') {
    const avatar = node('img', 'avatar');
    avatar.src = 'assets/avatar.png';
    avatar.alt = '';
    row.append(avatar);
  }
  const body = node('div', 'message-body');
  if (message.role === 'assistant') body.append(node('div', 'author', 'Co-Libri'));
  const text = message.role === 'assistant' && message.citations?.length
    ? message.text.replace(/ ?\[(\d+)\]/g, (reference, number) =>
      message.citations.some(citation => citation.number === Number(number)) ? '' : reference)
    : message.text;
  const bubble = node('div', 'bubble');
  if (message.role === 'assistant') renderAnswer(bubble, text, message.streaming || message.truncated);
  else bubble.textContent = text + (message.file ? '\n📎 ' + message.file : '');
  if (message.truncated) {
    bubble.append(node('p', '', 'Die Antwort wurde am Längenlimit abgeschnitten. Frag „Bitte weiter“, um sie fortzusetzen.'));
  }
  body.append(bubble);
  if (offerQuickReply && message.quickReply === 'sol001-horizontal') {
    const choices = node('div', 'quick-replies');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', 'Horizontale Überschneidungstoleranz');
    const options = [['Keine Toleranz', 'Keine horizontale Toleranz (0 mm)'], ['5 mm', '5 mm horizontal'], ['10 mm', '10 mm horizontal']];
    for (const [label, value] of options) {
      const button = node('button', 'quick-reply', label);
      button.dataset.reply = value;
      // Use the choice as the submitter so a separate draft stays in the input.
      button.type = 'submit';
      button.setAttribute('form', 'composer');
      choices.append(button);
    }
    body.append(choices);
  }
  row.append(body);
  ui.messages.append(row);
}
function render() {
  ui.history.replaceChildren();
  for (const chat of state.chats) {
    const button = node('button', '', chat.title);
    button.setAttribute('aria-current', String(chat.id === state.current));
    button.onclick = () => { state.current = chat.id; setAttachment(null); error(); render(); save(); };
    ui.history.append(button);
  }
  ui.messages.replaceChildren();
  addMessage({ role: 'assistant', text: 'Hallo! Bereit für ein bisschen Ordnung in deinem BIM-Modell? Was möchtest du heute überprüfen?' });
  const messages = current()?.messages ?? [];
  messages.forEach((message, index) => addMessage(message, index === messages.length - 1 && !pending));
  if (pending && pending === state.current) addMessage({ role: 'assistant', streaming: true, text: partialAnswer || 'Moment, ich sammle kurz meine Gedanken …' });
  ui.send.disabled = !!pending || switchingModel;
  ui.messages.scrollTop = ui.messages.scrollHeight;
}
function drawModels() {
  ui.models.replaceChildren();
  for (const [id, model] of Object.entries(models)) {
    const row = node('div', 'model');
    const radio = node('input');
    radio.type = 'radio';
    radio.name = 'model';
    radio.id = 'model-' + id;
    radio.checked = state.selected === id;
    radio.disabled = !!pending || switchingModel;
    radio.onchange = async () => {
      if (id === state.selected || pending || switchingModel) return;
      switchingModel = true;
      ui.send.disabled = true;
      ui['runtime-status'].textContent = 'Sprachmodell wird gewechselt …';
      drawModels();
      try {
        await api.unload(state.selected);
        state.selected = id;
        save();
        await refresh('Sprachmodell gewechselt.');
      } catch (e) {
        ui['runtime-status'].textContent = e.message;
      } finally {
        switchingModel = false;
        drawModels();
        render();
      }
    };
    const label = node('label', '', model.name);
    label.htmlFor = radio.id;
    label.append(node('small', '', modelStatus[id]?.installed ? 'Installiert · lokal verfügbar' : model.size));
    const button = node('button', '', modelStatus[id]?.installed ? 'Installiert' : 'Herunterladen');
    button.disabled = downloading || !modelStatus[id] || modelStatus[id].installed;
    button.onclick = () => download(id);
    row.append(radio, label, button);
    ui.models.append(row);
  }
}
async function refresh(message) {
  if (downloading) return;
  try {
    modelStatus = await api.status();
    ui['runtime-status'].textContent = message ?? 'Ollama ist verbunden.';
    ui.install.hidden = true;
  } catch {
    modelStatus = {};
    ui['runtime-status'].textContent = 'Ollama verbindet Co-Libri mit den Modellen. Installiere und starte es einmal.';
    ui.install.hidden = false;
  }
  drawModels();
}
async function download(id) {
  downloading = true;
  canceled = false;
  ui.cancel.hidden = false;
  ui.refresh.disabled = true;
  ui['runtime-status'].textContent = 'Download wird vorbereitet …';
  drawModels();
  let message;
  try { await api.pull(id); message = 'Download abgeschlossen.'; }
  catch (e) { message = canceled ? 'Download abgebrochen.' : e.message; }
  finally {
    downloading = false;
    ui.cancel.hidden = true;
    ui.refresh.disabled = false;
    await refresh(message);
  }
}
ui.composer.onsubmit = async event => {
  event.preventDefault();
  const quickReply = event.submitter?.dataset.reply;
  const text = quickReply ?? ui.question.value.trim();
  if ((!text && !attachment) || pending || switchingModel) return;
  error();
  const message = text || 'Hilf mir, diesen Solibri-Screenshot einzuordnen.';
  let chat = current();
  if (!chat) {
    chat = { id: crypto.randomUUID(), title: message.slice(0, 43), messages: [] };
    state.chats.unshift(chat);
    state.current = chat.id;
  }
  const history = chat.messages.slice();
  const model = state.selected;
  const file = quickReply ? null : attachment;
  chat.messages.push({ role: 'user', text: message, file: file?.name });
  if (!quickReply) {
    ui.question.value = '';
    setAttachment(null);
  }
  partialAnswer = '';
  pending = chat.id;
  save();
  render();
  try {
    const result = await api.answer({ model, history, text: message, image: file?.image });
    chat.messages.push({ role: 'assistant', text: result.answer, quickReply: result.quickReply, truncated: result.truncated });
    save();
  } catch (e) {
    chat.messages.pop();
    if (state.current === chat.id) {
      if (!quickReply) {
        ui.question.value = text;
        setAttachment(file);
      }
      error(e.message);
    }
    save();
  } finally { pending = null; render(); if (ui.preferences.open) drawModels(); }
};
ui.question.onkeydown = event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && !ui.send.disabled) {
    event.preventDefault();
    ui.composer.requestSubmit();
  }
};
ui.new.onclick = () => { state.current = null; ui.question.value = ''; setAttachment(null); error(); render(); save(); ui.question.focus(); };
ui.settings.onclick = () => { ui.preferences.showModal(); refresh(); };
ui.done.onclick = () => ui.preferences.close();
ui.refresh.onclick = () => refresh();
ui.install.onclick = () => api.installRuntime();
ui.cancel.onclick = () => { canceled = true; api.cancel(); };
ui.attachment.onclick = () => setAttachment(null);
ui.attach.onclick = async () => {
  try { const file = await api.attach(); if (file) setAttachment(file); }
  catch (e) { error(e.message); }
};
for (const button of document.querySelectorAll('[data-window]')) button.onclick = () => api.window(button.dataset.window);
api.partial(text => {
  if (!pending) return;
  partialAnswer = text;
  if (pending !== state.current || !text) return;
  const bubble = ui.messages.lastElementChild?.querySelector('.bubble');
  if (bubble) renderAnswer(bubble, text, true);
  ui.messages.scrollTop = ui.messages.scrollHeight;
});
api.progress(event => {
  ui['runtime-status'].textContent = event.total && event.completed !== undefined
    ? 'Download läuft · ' + Math.floor(event.completed / event.total * 100) + ' %'
    : 'Modell wird vorbereitet …';
});
api.load().then(saved => {
  if (saved) state = saved;
  render();
  return api.warmup(state.selected).then(status => {
    if (status === 'ollama-unavailable' && !pending) {
      error('Ich erreiche Ollama gerade nicht. Starte Ollama oder installiere es über die Einstellungen, falls es noch fehlt.');
    }
  });
}).catch(e => { render(); error(e.message); });
