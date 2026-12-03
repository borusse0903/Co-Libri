const api = window.colibri;
const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(element => [element.id, element]));
let state = { selected: 'qwen', current: null, chats: [] };
let attachment;
let pending = null;
let checkingModel = false;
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
  body.append(node('div', 'bubble', message.text + (message.file ? '\n📎 ' + message.file : '')));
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
  if (message.citations?.length) {
    const details = node('details', 'sources');
    details.append(node('summary', '', 'Quellen'));
    for (const cite of message.citations) details.append(node('p', '', '[' + cite.number + '] ' + cite.title + ' · ' + cite.source));
    body.append(details);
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
  addMessage({ role: 'assistant', text: 'Hallo! Was möchtest du in Solibri überprüfen?' });
  const messages = current()?.messages ?? [];
  messages.forEach((message, index) => addMessage(message, index === messages.length - 1 && !pending));
  if (pending && pending === state.current) addMessage({ role: 'assistant', text: 'Ich suche in der Solibri-Wissensbasis und formuliere die Antwort …' });
  ui.send.disabled = !!pending;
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
    radio.onchange = () => { state.selected = id; save(); };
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
  if ((!text && !attachment) || pending || checkingModel) return;
  error();
  checkingModel = true;
  ui.send.disabled = true;
  try {
    const status = await api.status();
    if (!status[state.selected]?.installed) throw new Error('Lade das ausgewählte Modell zuerst unter Einstellungen herunter.');
  } catch (e) {
    error(e.message);
    ui.send.disabled = false;
    if (!ui.preferences.open) ui.preferences.showModal();
    refresh();
    return;
  } finally { checkingModel = false; }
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
  pending = chat.id;
  save();
  render();
  try {
    const result = await api.answer({ model, history, text: message, image: file?.image });
    chat.messages.push({ role: 'assistant', text: result.answer, citations: result.citations, quickReply: result.quickReply });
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
  } finally { pending = null; render(); }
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
api.progress(event => {
  ui['runtime-status'].textContent = event.total && event.completed !== undefined
    ? 'Download läuft · ' + Math.floor(event.completed / event.total * 100) + ' %'
    : 'Modell wird vorbereitet …';
});
api.load().then(saved => { if (saved) state = saved; render(); }).catch(e => { render(); error(e.message); });
