'use strict';

const path = require('node:path');
const fs = require('node:fs/promises');
const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const { createThumbnail, thumbnailPathFor } = require('./thumbnail');

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 360,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.loadFile(path.join(__dirname, 'index.html'));
}

ipcMain.handle('thumbnail:pick-and-create', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    properties: ['openFile'],
    filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'bmp', 'gif', 'tif', 'tiff'] }],
  });
  if (canceled || filePaths.length === 0) return { canceled: true };

  const source = filePaths[0];
  const target = thumbnailPathFor(source);
  try {
    const thumb = await createThumbnail(await fs.readFile(source));
    await fs.writeFile(target, thumb);
    return { canceled: false, source, target };
  } catch (err) {
    return { canceled: false, error: err.message };
  }
});

// Windows (Squirrel installer): on install/update/uninstall the app is launched with a
// --squirrel-* flag. This module creates/removes shortcuts; we just quit, no window.
if (require('electron-squirrel-startup')) {
  app.quit();
} else {
  app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
