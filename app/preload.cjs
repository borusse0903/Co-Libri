const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('colibri', {
  load: () => ipcRenderer.invoke('state:load'),
  save: state => ipcRenderer.invoke('state:save', state),
  status: () => ipcRenderer.invoke('models:status'),
  warmup: id => ipcRenderer.invoke('models:warmup', id),
  unload: id => ipcRenderer.invoke('models:unload', id),
  installRuntime: () => ipcRenderer.invoke('models:install-runtime'),
  pull: id => ipcRenderer.invoke('models:pull', id),
  cancel: () => ipcRenderer.invoke('models:cancel'),
  progress: callback => ipcRenderer.on('models:progress', (_, data) => callback(data)),
  window: action => ipcRenderer.invoke('window:action', action),
  exportChats: (chats, directory, scope) => ipcRenderer.invoke('chats:export', chats, directory, scope),
  importChats: directory => ipcRenderer.invoke('chats:import', directory),
  chooseDirectory: directory => ipcRenderer.invoke('paths:choose', directory),
  chooseIfc: directory => ipcRenderer.invoke('ifc:choose', directory),
  saveFile: (artifact, directory) => ipcRenderer.invoke('chat:save-file', artifact, directory),
  attach: directory => ipcRenderer.invoke('chat:attach', directory),
  partial: callback => ipcRenderer.on('chat:partial', (_, requestId, text) => callback(requestId, text)),
  stopAnswer: requestId => ipcRenderer.invoke('chat:cancel', requestId),
  answer: data => ipcRenderer.invoke('chat:answer', data)
});
