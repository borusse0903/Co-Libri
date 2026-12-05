const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const runtime = require('./runtime.cjs');
const chatExchange = require('./chat-exchange.cjs');
const { loadKnowledge } = require('./knowledge.cjs');
const { buildChatContext } = require('./chat-context.cjs');
const { readModel, modelExcerpt } = require('./ifc-context.cjs');
const { requestedFormat, buildFile } = require('./chat-files.cjs');

const icon = path.join(__dirname, 'assets', 'co-libri.ico');
let window;
let index;
let storage;
let activePull;
const warmingModels = new Map();
const activeAnswers = new Map();
let writeQueue = Promise.resolve();
async function save(state) {
  const snapshot = JSON.stringify(state);
  writeQueue = writeQueue.catch(() => {}).then(async () => {
    await fs.writeFile(storage + '.tmp', snapshot);
    await fs.rename(storage + '.tmp', storage);
  });
  return writeQueue;
}
function currentDocument() {
  return path.join(__dirname, 'index.html');
}

app.setName('Co-Libri');
app.setAppUserModelId('de.colibri.desktop');
app.whenReady().then(() => {
  storage = path.join(app.getPath('userData'), 'chats.json');
  index = loadKnowledge(app.isPackaged ? path.join(process.resourcesPath, 'wissen') : path.join(__dirname, '..', 'docs'));
  window = new BrowserWindow({
    width: 1224, height: 800, minWidth: 620, minHeight: 480,
    title: 'Co-Libri', backgroundColor: '#f5f5f6', icon, frame: false,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', event => event.preventDefault());
  window.loadFile(currentDocument());
}).catch(error => {
  dialog.showErrorBox('Co-Libri konnte nicht starten', error.message);
  app.quit();
});
app.on('window-all-closed', () => app.quit());

ipcMain.handle('state:load', async () => {
  try { return JSON.parse(await fs.readFile(storage, 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
});
ipcMain.handle('state:save', (_, state) => save(state));
ipcMain.handle('models:status', () => runtime.status());
ipcMain.handle('models:warmup', (_, id) => {
  if (!warmingModels.has(id)) {
    const warming = runtime.warmup(id)
      .catch(error => {
        if (error.code === 'OLLAMA_UNAVAILABLE') return 'ollama-unavailable';
        // Chat requests can retry model loading and show the actual error.
      })
      .finally(() => warmingModels.delete(id));
    warmingModels.set(id, warming);
  }
  return warmingModels.get(id);
});
ipcMain.handle('models:unload', async (_, id) => {
  await warmingModels.get(id);
  await runtime.unload(id);
});
ipcMain.handle('models:install-runtime', () => shell.openExternal('https://ollama.com/download'));
ipcMain.handle('models:pull', async (event, id) => {
  if (activePull) throw new Error('Ein Download läuft bereits.');
  const controller = new AbortController();
  activePull = controller;
  try {
    await runtime.pull(id, data => { if (!event.sender.isDestroyed()) event.sender.send('models:progress', data); }, controller.signal);
  } finally { activePull = null; }
});
ipcMain.handle('models:cancel', () => { activePull?.abort(); });
ipcMain.handle('window:action', (_, action) => {
  if (action === 'minimize') window.minimize();
  if (action === 'maximize') window.isMaximized() ? window.unmaximize() : window.maximize();
  if (action === 'close') window.close();
});
async function existingDirectory(directory) {
  if (typeof directory !== 'string' || !path.isAbsolute(directory)) return;
  const stat = await fs.stat(directory).catch(() => null);
  if (stat?.isDirectory()) return directory;
}

const chatExtension = '.colibri-chat';
const chatFilters = [{ name: 'Co-Libri-Chats', extensions: ['colibri-chat'] }];
const maxChatExportBytes = 32 * 1024 * 1024;

ipcMain.handle('chats:export', async (_, chats, directory, scope) => {
  const content = chatExchange.encode(chats);
  if (Buffer.byteLength(content) > maxChatExportBytes) throw new Error('Der Chatexport ist größer als 32 MB.');
  const name = scope === 'all' ? 'Co-Libri-Chatverlauf' : 'Co-Libri-Aktiver-Chat';
  const result = await dialog.showSaveDialog(window, {
    defaultPath: path.join(await existingDirectory(directory) ?? app.getPath('downloads'), name + chatExtension),
    filters: chatFilters
  });
  if (result.canceled) return false;
  if (path.extname(result.filePath).toLowerCase() !== chatExtension) throw new Error('Bitte behalte die Endung ' + chatExtension + ' bei.');
  await fs.writeFile(result.filePath, content, 'utf8');
  return true;
});

ipcMain.handle('chats:import', async (_, directory) => {
  const result = await dialog.showOpenDialog(window, {
    defaultPath: await existingDirectory(directory),
    properties: ['openFile'], filters: chatFilters
  });
  if (result.canceled) return null;
  const file = result.filePaths[0];
  const stat = await fs.stat(file);
  if (!stat.isFile() || stat.size > maxChatExportBytes) throw new Error('Bitte wähle einen Co-Libri-Chatexport bis 32 MB.');
  return chatExchange.decode(await fs.readFile(file, 'utf8'));
});

ipcMain.handle('paths:choose', async (_, directory) => {
  const result = await dialog.showOpenDialog(window, {
    properties: ['openDirectory'],
    title: 'Standardordner auswählen',
    defaultPath: await existingDirectory(directory)
  });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.handle('chat:attach', async (_, directory) => {
  const selected = await dialog.showOpenDialog(window, {
    defaultPath: await existingDirectory(directory),
    properties: ['openFile'], filters: [{ name: 'Screenshots', extensions: ['png', 'jpg', 'jpeg', 'webp'] }]
  });
  if (selected.canceled) return null;
  const file = selected.filePaths[0];
  if ((await fs.stat(file)).size > 8 * 1024 * 1024) throw new Error('Bitte wähle ein Bild bis 8 MB.');
  return { name: path.basename(file), image: (await fs.readFile(file)).toString('base64') };
});
ipcMain.handle('ifc:choose', async (_, directory) => {
  const selected = await dialog.showOpenDialog(window, {
    defaultPath: await existingDirectory(directory),
    properties: ['openFile'], filters: [{ name: 'IFC-Modelle', extensions: ['ifc'] }]
  });
  if (selected.canceled) return null;
  const file = selected.filePaths[0];
  const model = await readModel(file);
  return { path: file, name: path.basename(file), schema: model.schema };
});

function artifactDirectory() {
  return path.join(app.getPath('userData'), 'chat-files');
}

ipcMain.handle('chat:save-file', async (_, artifact, directory) => {
  const { id, name } = artifact;
  if (!/^[a-f0-9-]{36}$/.test(id) || !/^[\p{L}\p{N}_-]+\.(ids|xlsx)$/u.test(name)) {
    throw new Error('Ungültige Chatdatei.');
  }
  const extension = path.extname(name);
  const buffer = await fs.readFile(path.join(artifactDirectory(), id + extension));
  const result = await dialog.showSaveDialog(window, {
    defaultPath: path.join(await existingDirectory(directory) ?? app.getPath('downloads'), name),
    filters: [{ name: extension.slice(1).toUpperCase(), extensions: [extension.slice(1)] }]
  });
  if (result.canceled) return;
  if (path.extname(result.filePath).toLowerCase() !== extension) throw new Error('Bitte behalte die Dateiendung ' + extension + ' bei.');
  await fs.writeFile(result.filePath, buffer);
});

ipcMain.handle('chat:cancel', (event, requestId) => {
  const active = activeAnswers.get(event.sender.id);
  if (active?.requestId === requestId) active.controller.abort();
});

ipcMain.handle('chat:answer', async (event, request) => {
  const sender = event.sender;
  const senderId = sender.id;
  if (activeAnswers.has(senderId)) throw new Error('Eine Antwort wird bereits geschrieben.');
  const controller = new AbortController();
  const { signal } = controller;
  const abort = () => controller.abort();
  let resolveAbort;
  const canceled = new Promise(resolve => { resolveAbort = () => resolve({ canceled: true }); });
  signal.addEventListener('abort', resolveAbort, { once: true });
  sender.once('destroyed', abort);
  activeAnswers.set(senderId, { controller, requestId: request.requestId });
  try {
    return await Promise.race([answerChat(event, request, signal), canceled]);
  } finally {
    activeAnswers.delete(senderId);
    signal.removeEventListener('abort', resolveAbort);
    sender.removeListener('destroyed', abort);
  }
});

async function answerChat(event, { requestId, model, history, text, image, ifcFiles = [] }, signal) {
  const opener = text.trim().toLowerCase().replace(/[.!?]+$/, '');
  if (!image && !history.length && /^(?:(?:hallo|hi|hey)[, ]+)?ich habe eine frage (?:zu|über) (?:meinem|einem|den|meinen) regelsatz$/.test(opener)) {
    return { answer: 'Klar, legen wir los. Was möchtest du zu deinem Regelsatz wissen?' };
  }
  if (!image && !history.length && /^(hallo|hi|hey|guten tag|guten morgen)$/.test(opener)) {
    return { answer: 'Hallo! Wobei kann ich dir in Solibri helfen?' };
  }
  await warmingModels.get(model);
  signal.throwIfAborted();
  if (!(await runtime.status())[model]?.installed) {
    throw new Error('Lade das ausgewählte Modell unter Einstellungen herunter.');
  }
  const files = ifcFiles.slice(0, 2);
  const format = requestedFormat(text, history);
  const modelQuestion = [history.filter(message => message.role === 'user').at(-1)?.text, text].filter(Boolean).join(' ');
  const relevant = format === 'ids' || /ifc|modell|bauteil|attribut|pset|eigenschaft|klassifi|material|regelsatz|w[aä]nd|wand|öffnung/i.test(text);
  const models = relevant ? await Promise.all(files.map(async file => {
    try { return await readModel(file.path); }
    catch { return null; }
  })) : [];
  const modelContext = models.length ? JSON.stringify(models.map((entry, i) => ({
    file: path.basename(files[i].path),
    ...(entry ? modelExcerpt(entry, modelQuestion) : { status: 'IFC-Datei nicht lesbar' })
  }))) : '';
  signal.throwIfAborted();
  const { messages, allowsTolerance } = buildChatContext(index, { history, text, image, modelContext, format });
  const { text: response, truncated } = await runtime.chat(model, messages, partial => {
    if (!signal.aborted && !event.sender.isDestroyed()) event.sender.send('chat:partial', requestId, partial.split('[[')[0]);
  }, signal);
  signal.throwIfAborted();
  const marker = /(?:^|\n)\[\[SOL001_HORIZONTAL\]\]\s*$/;
  const quickReply = !format && !truncated && allowsTolerance && marker.test(response) && response.replace(marker, '').includes('?')
    ? 'sol001-horizontal'
    : null;
  const [visible, fileData] = response.split('[[DATEI]]', 2);
  let answer = visible.replaceAll('[[SOL001_HORIZONTAL]]', '').trim();
  let artifact;
  if (format && fileData && !truncated) {
    try {
      if (format === 'ids' && models.some(entry => !entry)) throw new Error('Eine zugeordnete IFC ist nicht lesbar.');
      const { name, buffer } = await buildFile(format, fileData.trim(), models);
      const id = randomUUID();
      await fs.mkdir(artifactDirectory(), { recursive: true });
      signal.throwIfAborted();
      const output = path.join(artifactDirectory(), id + path.extname(name));
      await fs.writeFile(output, buffer, { flag: 'wx' });
      if (signal.aborted) {
        await fs.unlink(output);
        signal.throwIfAborted();
      }
      artifact = { id, name };
    } catch (error) {
      signal.throwIfAborted();
      const reason = error instanceof SyntaxError ? 'Die Dateiangaben waren unvollständig oder ungültig.' : error.message;
      answer = [answer, 'Ich konnte die Datei nicht erstellen. ' + reason].filter(Boolean).join('\n\n');
    }
  } else if (fileData !== undefined) {
    answer = [answer, 'Die Dateiangaben sind unvollständig. Bitte grenze den gewünschten Inhalt ein.'].filter(Boolean).join('\n\n');
  }
  if (!answer && artifact) answer = 'Die Datei ist fertig.';
  return { answer, quickReply, truncated, artifact };
}
