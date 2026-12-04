const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const runtime = require('./runtime.cjs');
const { loadKnowledge } = require('./knowledge.cjs');
const { buildChatContext } = require('./chat-context.cjs');

const icon = path.join(__dirname, 'assets', 'co-libri.ico');
let window;
let index;
let storage;
let activePull;
const warmingModels = new Map();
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
    width: 1040, height: 680, minWidth: 620, minHeight: 480,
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
ipcMain.handle('chat:attach', async () => {
  const selected = await dialog.showOpenDialog(window, {
    properties: ['openFile'], filters: [{ name: 'Screenshots', extensions: ['png', 'jpg', 'jpeg', 'webp'] }]
  });
  if (selected.canceled) return null;
  const file = selected.filePaths[0];
  if ((await fs.stat(file)).size > 8 * 1024 * 1024) throw new Error('Bitte wähle ein Bild bis 8 MB.');
  return { name: path.basename(file), image: (await fs.readFile(file)).toString('base64') };
});
ipcMain.handle('chat:answer', async (event, { model, history, text, image }) => {
  const opener = text.trim().toLowerCase().replace(/[.!?]+$/, '');
  if (!image && !history.length && /^(?:(?:hallo|hi|hey)[, ]+)?ich habe eine frage (?:zu|über) (?:meinem|einem|den|meinen) regelsatz$/.test(opener)) {
    return { answer: 'Klar, legen wir los. Was möchtest du zu deinem Regelsatz wissen?' };
  }
  if (!image && !history.length && /^(hallo|hi|hey|guten tag|guten morgen)$/.test(opener)) {
    return { answer: 'Hallo! Wobei kann ich dir in Solibri helfen?' };
  }
  await warmingModels.get(model);
  if (!(await runtime.status())[model]?.installed) {
    throw new Error('Lade das ausgewählte Modell unter Einstellungen herunter.');
  }
  const { messages, allowsTolerance } = buildChatContext(index, { history, text, image });
  const { text: response, truncated } = await runtime.chat(model, messages, partial => {
    if (!event.sender.isDestroyed()) event.sender.send('chat:partial', partial.split('[[')[0]);
  });
  const marker = /(?:^|\n)\[\[SOL001_HORIZONTAL\]\]\s*$/;
  const quickReply = !truncated && allowsTolerance && marker.test(response) && response.replace(marker, '').includes('?')
    ? 'sol001-horizontal'
    : null;
  const answer = response.replaceAll('[[SOL001_HORIZONTAL]]', '').trim();
  return { answer, quickReply, truncated };
});
