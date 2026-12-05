const api = window.colibri;
const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(element => [element.id, element]));
let state = { selected: 'qwen', current: null, chats: [] };
let attachment;
let pending = null;
let switchingModel = false;
let choosingIfc = false;
let partialAnswer = '';
let answerRequestId;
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
    if (!trimmed || /^[-*_]{3,}$/.test(trimmed) || (incomplete && /^#{1,6}$/.test(trimmed))) {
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

function renderIfcFiles() {
  const panel = ui['ifc-files'];
  panel.replaceChildren();
  const files = current()?.ifcFiles ?? [];
  if (!files.length) {
    const button = node('button', 'ifc-chip', choosingIfc ? 'IFC wird gelesen …' : '+ IFC auswählen');
    button.type = 'button';
    button.disabled = choosingIfc || !!pending;
    button.onclick = () => chooseIfc();
    panel.append(button);
    return;
  }
  files.forEach((file, index) => {
    const menu = node('details', 'ifc-menu');
    const trigger = node('summary', 'ifc-chip');
    trigger.title = file.name + ' · ' + file.schema + ' · Nur lesend';
    trigger.append(node('span', 'ifc-name', file.name), node('span', 'ifc-chevron', '⌄'));
    const actions = node('div', 'ifc-actions');
    const options = [['IFC ersetzen', () => chooseIfc(index)], ['IFC entfernen', () => setIfc(index)]];
    if (files.length < 2) options.unshift(['Weitere IFC hinzufügen', () => chooseIfc()]);
    for (const [label, action] of options) {
      const button = node('button', '', label);
      button.type = 'button';
      button.disabled = choosingIfc || !!pending;
      button.onclick = () => { menu.open = false; action(); };
      actions.append(button);
    }
    menu.append(trigger, actions);
    panel.append(menu);
  });
  if (choosingIfc) panel.append(node('span', 'ifc-progress', 'IFC wird gelesen …'));
}

function setIfc(index, file) {
  let chat = current();
  if (!chat) {
    if (!file) return;
    chat = { id: crypto.randomUUID(), title: file.name, messages: [] };
    state.chats.unshift(chat);
    state.current = chat.id;
  }
  const files = chat.ifcFiles ??= [];
  if (file && files.some((entry, slot) => entry.path === file.path && slot !== index)) {
    error('Diese IFC ist bereits in diesem Chat zugeordnet.');
    return;
  }
  const previous = files[index];
  if (index === undefined) {
    if (!file || files.length >= 2) return;
    files.push(file);
  } else if (file) files.splice(index, 1, file);
  else files.splice(index, 1);
  const label = previous && file ? 'Modell gewechselt · ' + previous.name + ' → ' + file.name
    : file ? 'Modell hinzugefügt · ' + file.name : 'Modell entfernt · ' + previous.name;
  chat.messages.push({ role: 'event', text: label });
  render();
  save();
}

async function chooseIfc(index) {
  if (choosingIfc || pending) return;
  const chatId = state.current;
  choosingIfc = true;
  error();
  renderIfcFiles();
  try {
    const file = await api.chooseIfc(state.folders?.import?.selected);
    if (file && chatId === state.current && !pending) setIfc(index, file);
  } catch (e) {
    if (chatId === state.current) error(e.message.replace(/^Error invoking remote method '[^']+': Error: /, ''));
  } finally {
    choosingIfc = false;
    renderIfcFiles();
  }
}

function addMessage(message, offerQuickReply = false) {
  if (message.role === 'event') {
    ui.messages.append(node('div', 'chat-event', message.text));
    return;
  }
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
  if (message.role === 'assistant') renderAnswer(bubble, text, message.streaming || message.truncated || message.canceled);
  else bubble.textContent = text + (message.file ? '\n📎 ' + message.file : '');
  if (message.canceled) bubble.append(node('p', '', 'Antwort abgebrochen.'));
  if (message.truncated) {
    bubble.append(node('p', '', 'Die Antwort wurde am Längenlimit abgeschnitten. Frag „Bitte weiter“, um sie fortzusetzen.'));
  }
  body.append(bubble);
  if (message.artifact) {
    const card = node('button', 'file-card');
    card.type = 'button';
    card.setAttribute('aria-label', message.artifact.name + ' speichern');
    const icon = node('span', 'file-download-icon');
    icon.setAttribute('aria-hidden', 'true');
    card.append(icon, node('span', 'file-name', message.artifact.name));
    card.onclick = async () => {
      try { await api.saveFile(message.artifact, state.folders?.export?.selected); }
      catch (e) { error(e.message.replace(/^Error invoking remote method '[^']+': Error: /, '')); }
    };
    body.append(card);
  }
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
function isNearChatBottom() {
  const { scrollHeight, scrollTop, clientHeight } = ui.messages;
  return scrollHeight - scrollTop - clientHeight <= 8;
}

let draggedChat;
let chatActionId;
let renameChatId;
const chatActions = ui['chat-actions'];
const renameDialog = ui['rename-chat'];

function clearDropMarkers() {
  for (const row of ui.history.querySelectorAll('[data-drop]')) delete row.dataset.drop;
}

function renderHistory() {
  const scrollTop = ui.history.scrollTop;
  chatActions.hidePopover();
  ui.history.replaceChildren();
  for (const chat of state.chats) {
    const row = node('div', 'history-row');
    const button = node('button', 'history-title', chat.title);
    const actions = node('button', 'history-more', '⋯');
    button.title = chat.title;
    button.setAttribute('aria-current', String(chat.id === state.current));
    button.onclick = () => { state.current = chat.id; setAttachment(null); error(); render(); save(); };
    actions.setAttribute('aria-label', 'Aktionen für ' + chat.title);
    actions.setAttribute('aria-controls', chatActions.id);
    actions.setAttribute('popovertarget', chatActions.id);
    actions.onclick = () => {
      chatActionId = chat.id;
      ui['chat-delete'].disabled = pending === chat.id;
      const rect = actions.getBoundingClientRect();
      chatActions.style.left = rect.right + 'px';
      chatActions.style.top = Math.min(rect.top, window.innerHeight - 92) + 'px';
    };

    row.draggable = true;
    row.ondragstart = event => {
      draggedChat = chat.id;
      event.dataTransfer.setData('text/plain', chat.id);
      event.dataTransfer.effectAllowed = 'move';
      chatActions.hidePopover();
      row.classList.add('is-dragging');
    };
    row.ondragover = event => {
      if (!draggedChat || draggedChat === chat.id) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      const rect = row.getBoundingClientRect();
      row.dataset.drop = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after';
    };
    row.ondragleave = event => {
      if (!(event.relatedTarget instanceof Node) || !row.contains(event.relatedTarget)) delete row.dataset.drop;
    };
    row.ondrop = event => {
      if (!draggedChat || draggedChat === chat.id) return;
      event.preventDefault();
      const source = state.chats.findIndex(entry => entry.id === draggedChat);
      const after = row.dataset.drop === 'after';
      if (source < 0) return;
      const [moved] = state.chats.splice(source, 1);
      state.chats.splice(state.chats.indexOf(chat) + Number(after), 0, moved);
      draggedChat = undefined;
      renderHistory();
      save();
    };
    row.ondragend = () => {
      draggedChat = undefined;
      row.classList.remove('is-dragging');
      clearDropMarkers();
    };
    row.append(button, actions);
    ui.history.append(row);
  }
  ui.history.scrollTop = scrollTop;
}

ui['chat-rename'].onclick = () => {
  const chat = state.chats.find(entry => entry.id === chatActionId);
  if (!chat) return;
  chatActions.hidePopover();
  renameChatId = chat.id;
  renameDialog.returnValue = '';
  ui['chat-title'].value = chat.title;
  renameDialog.showModal();
  ui['chat-title'].select();
};

ui['chat-rename-cancel'].onclick = () => renameDialog.close();

renameDialog.addEventListener('close', () => {
  const title = ui['chat-title'].value.trim();
  const chat = state.chats.find(entry => entry.id === renameChatId);
  if (renameDialog.returnValue !== 'save' || !chat || !title) return;
  chat.title = title;
  chat.customTitle = true;
  renderHistory();
  save();
});

ui['chat-delete'].onclick = () => {
  const chat = state.chats.find(entry => entry.id === chatActionId);
  chatActions.hidePopover();
  if (!chat || pending === chat.id || !window.confirm('Chat „' + chat.title + '“ löschen?')) return;
  state.chats.splice(state.chats.indexOf(chat), 1);
  if (state.current === chat.id) {
    state.current = null;
    ui.question.value = '';
    setAttachment(null);
    error();
    render();
  } else renderHistory();
  save();
};

function render({ preserveScroll = false } = {}) {
  const scrollTop = preserveScroll && !isNearChatBottom() ? ui.messages.scrollTop : null;
  renderHistory();
  ui.messages.replaceChildren();
  addMessage({ role: 'assistant', text: 'Hallo! Bereit für ein bisschen Ordnung in deinem BIM-Modell? Was möchtest du heute überprüfen?' });
  const messages = current()?.messages ?? [];
  messages.forEach((message, index) => addMessage(message, index === messages.length - 1 && !pending));
  if (pending && pending === state.current) addMessage({ role: 'assistant', streaming: true, text: partialAnswer || 'Moment, ich sammle kurz meine Gedanken …' });
  renderIfcFiles();
  ui.send.hidden = !!pending;
  ui['stop-answer'].hidden = !pending;
  ui['stop-answer'].disabled = false;
  ui.send.disabled = !!pending || switchingModel;
  renderChatExchange();
  ui.messages.scrollTop = scrollTop ?? ui.messages.scrollHeight;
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
  const history = chat.messages.filter(entry => entry.role !== 'event');
  if (!history.length && !chat.customTitle) chat.title = message.slice(0, 43);
  const model = state.selected;
  const file = quickReply ? null : attachment;
  chat.messages.push({ role: 'user', text: message, file: file?.name });
  if (!quickReply) {
    ui.question.value = '';
    setAttachment(null);
  }
  partialAnswer = '';
  pending = chat.id;
  answerRequestId = crypto.randomUUID();
  save();
  render();
  try {
    const result = await api.answer({ requestId: answerRequestId, model, history, text: message, image: file?.image, ifcFiles: chat.ifcFiles ?? [] });
    if (result.canceled) {
      chat.messages.push({ role: 'assistant', text: partialAnswer, canceled: true });
      if (state.current === chat.id && !quickReply && !ui.question.value && !attachment) {
        ui.question.value = text;
        setAttachment(file);
        ui.question.focus();
      }
      save();
      return;
    }
    chat.messages.push({ role: 'assistant', text: result.answer, quickReply: result.quickReply, truncated: result.truncated, artifact: result.artifact });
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
  } finally { pending = null; answerRequestId = undefined; render({ preserveScroll: true }); if (ui.preferences.open) drawModels(); }
};
document.addEventListener('click', event => {
  for (const menu of ui['ifc-files'].querySelectorAll('details[open]')) {
    if (!menu.contains(event.target)) menu.open = false;
  }
});
ui['ifc-files'].addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = event.target.closest('details[open]');
  if (menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
ui['stop-answer'].onclick = async () => {
  const requestId = answerRequestId;
  if (!requestId) return;
  ui['stop-answer'].disabled = true;
  try { await api.stopAnswer(requestId); }
  catch (e) {
    if (requestId === answerRequestId) {
      ui['stop-answer'].disabled = false;
      error(e.message);
    }
  }
};
ui.question.onkeydown = event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && !ui.send.disabled) {
    event.preventDefault();
    ui.composer.requestSubmit();
  }
};
ui.new.onclick = () => { state.current = null; ui.question.value = ''; setAttachment(null); error(); render(); save(); ui.question.focus(); };
function folderLabel(folder) {
  const root = folder.match(/^(?:[a-z]:[\\/]|\\\\|\/)/i)?.[0] ?? '';
  const characters = Array.from(folder);
  if (characters.length <= root.length + 3 + 50) return folder;
  return root + '...' + characters.slice(-50).join('');
}

function renderFolders() {
  for (const kind of ['import', 'export']) {
    const select = ui[kind + '-folder'];
    const settings = state.folders?.[kind];
    const fallback = new Option(kind === 'export' ? 'Downloads (Standard)' : 'Systemstandard', '');
    const folders = (settings?.recent ?? []).toSorted((a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' }));
    select.replaceChildren(fallback, ...folders.map(folder => {
      const option = new Option(folderLabel(folder), folder);
      option.title = folder;
      return option;
    }));
    select.value = settings?.selected ?? '';
    select.title = select.value;
  }
}

function folderSettings(kind) {
  state.folders ??= {};
  return state.folders[kind] ??= { selected: '', recent: [] };
}

for (const kind of ['import', 'export']) {
  const select = ui[kind + '-folder'];
  const browse = ui[kind + '-folder-add'];
  select.onchange = () => {
    folderSettings(kind).selected = select.value;
    select.title = select.value;
    save();
  };
  browse.onclick = async () => {
    browse.disabled = true;
    const status = ui['folder-status'];
    status.hidden = true;
    try {
      const folder = await api.chooseDirectory(select.value);
      if (!folder) return;
      const settings = folderSettings(kind);
      if (!settings.recent.includes(folder)) settings.recent.unshift(folder);
      settings.selected = folder;
      renderFolders();
      save();
    } catch (e) {
      status.textContent = e.message;
      status.hidden = false;
    } finally { browse.disabled = false; }
  };
}

let exchangingChats = false;

function renderChatExchange() {
  ui['export-active-chat'].disabled = exchangingChats || !current() || pending === state.current && !!pending;
  ui['export-all-chats'].disabled = exchangingChats || !state.chats.length || !!pending;
  ui['import-chats'].disabled = exchangingChats;
}

function chatSignature(chat) {
  return JSON.stringify([
    chat.title, chat.customTitle === true,
    chat.messages.map(message => [
      message.role, message.text, message.file?.split(/[\\/]/).at(-1) ?? null,
      message.truncated === true, message.canceled === true
    ])
  ]);
}

function mergeImportedChats(imported) {
  const signatures = new Set(state.chats.map(chatSignature));
  const ids = new Set(state.chats.map(chat => chat.id));
  const added = [];
  for (const chat of imported) {
    const signature = chatSignature(chat);
    if (signatures.has(signature)) continue;
    signatures.add(signature);
    const id = ids.has(chat.id) ? crypto.randomUUID() : chat.id;
    ids.add(id);
    added.push({ ...chat, id });
  }
  state.chats.unshift(...added);
  return added.length;
}

async function exchangeChats(action) {
  if (exchangingChats) return;
  const status = ui['chat-exchange-status'];
  exchangingChats = true;
  status.hidden = true;
  renderChatExchange();
  try {
    let report;
    if (action === 'import') {
      const chats = await api.importChats(state.folders?.import?.selected);
      if (!chats) return;
      const count = mergeImportedChats(chats);
      if (count) {
        renderHistory();
        await api.save(state);
      }
      report = count + ' importiert, ' + (chats.length - count) + ' bereits vorhanden.';
    } else {
      const chat = current();
      const chats = action === 'active' ? chat && [chat] : state.chats;
      if (!chats?.length) return;
      const saved = await api.exportChats(chats, state.folders?.export?.selected, action);
      if (!saved) return;
      report = chats.length === 1 ? 'Ein Chat wurde exportiert.' : chats.length + ' Chats wurden exportiert.';
    }
    status.textContent = report;
    status.hidden = false;
  } catch (e) {
    status.textContent = e.message.replace(/^Error invoking remote method '[^']+': Error: /, '');
    status.hidden = false;
  } finally {
    exchangingChats = false;
    renderChatExchange();
  }
}

ui['export-active-chat'].onclick = () => exchangeChats('active');
ui['export-all-chats'].onclick = () => exchangeChats('all');
ui['import-chats'].onclick = () => exchangeChats('import');

ui.settings.onclick = () => {
  renderFolders();
  renderChatExchange();
  ui['chat-exchange-status'].hidden = true;
  ui.preferences.showModal();
  refresh();
};
ui.done.onclick = () => ui.preferences.close();
ui.refresh.onclick = () => refresh();
ui.install.onclick = () => api.installRuntime();
ui.cancel.onclick = () => { canceled = true; api.cancel(); };
ui.attachment.onclick = () => setAttachment(null);
ui.attach.onclick = async () => {
  try { const file = await api.attach(state.folders?.import?.selected); if (file) setAttachment(file); }
  catch (e) { error(e.message); }
};
for (const button of document.querySelectorAll('[data-window]')) button.onclick = () => api.window(button.dataset.window);
api.partial((requestId, text) => {
  if (!pending || requestId !== answerRequestId) return;
  partialAnswer = text;
  if (pending !== state.current || !text) return;
  const bubble = ui.messages.lastElementChild?.querySelector('.bubble');
  if (!bubble) return;
  const followAnswer = isNearChatBottom();
  renderAnswer(bubble, text, true);
  if (followAnswer) ui.messages.scrollTop = ui.messages.scrollHeight;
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
