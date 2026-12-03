const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('colibri', {
  load: () => ipcRenderer.invoke('state:load'),
  save: state => ipcRenderer.invoke('state:save', state),
  status: () => ipcRenderer.invoke('models:status'),
  installRuntime: () => ipcRenderer.invoke('models:install-runtime'),
  pull: id => ipcRenderer.invoke('models:pull', id),
  cancel: () => ipcRenderer.invoke('models:cancel'),
  progress: callback => ipcRenderer.on('models:progress', (_, data) => callback(data)),
  window: action => ipcRenderer.invoke('window:action', action),
  attach: () => ipcRenderer.invoke('chat:attach'),
  answer: data => ipcRenderer.invoke('chat:answer', data)
});
