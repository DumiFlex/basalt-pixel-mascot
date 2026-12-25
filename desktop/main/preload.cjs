/* All the page can do: say what it needs, and hear what goes on. */
const { contextBridge, ipcRenderer } = require('electron');
const HEARD = ['desk', 'pointer', 'idle', 'locked', 'music', 'own', 'panel', 'home'],
  SAID = ['ready', 'keep', 'solid', 'riding', 'panel', 'type', 'own'];
contextBridge.exposeInMainWorld('desktop', {
  begin: () => ipcRenderer.invoke('begin'),
  programs: () => ipcRenderer.invoke('programs'),
  say: (what, ...more) => SAID.includes(what) && ipcRenderer.send(what, ...more),
  on: (what, fn) => HEARD.includes(what) && ipcRenderer.on(what, (_, value) => fn(value)),
});
