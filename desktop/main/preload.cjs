/* All the page can do: say what it needs, and hear what goes on. */
const { contextBridge, ipcRenderer } = require('electron');
const HEARD = ['desk', 'pointer', 'idle', 'locked', 'music', 'own', 'panel', 'home', 'freed', 'tug', 'out', 'time', 'news'],
  SAID = ['ready', 'keep', 'solid', 'riding', 'panel', 'type', 'own', 'carry', 'drop', 'shake', 'rest', 'time'];
contextBridge.exposeInMainWorld('desktop', {
  begin: () => ipcRenderer.invoke('begin'),
  programs: () => ipcRenderer.invoke('programs'),
  newest: () => ipcRenderer.invoke('newest'),
  take: () => ipcRenderer.invoke('take'),
  say: (what, ...more) => SAID.includes(what) && ipcRenderer.send(what, ...more),
  on: (what, fn) => HEARD.includes(what) && ipcRenderer.on(what, (_, value) => fn(value)),
});
