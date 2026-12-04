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
  chooseIfc: () => ipcRenderer.invoke('ifc:choose'),
  saveFile: artifact => ipcRenderer.invoke('chat:save-file', artifact),
  attach: () => ipcRenderer.invoke('chat:attach'),
  partial: callback => ipcRenderer.on('chat:partial', (_, text) => callback(text)),
  answer: data => ipcRenderer.invoke('chat:answer', data)
});
