'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('thumbnails', {
  pickAndCreate: () => ipcRenderer.invoke('thumbnail:pick-and-create'),
});
