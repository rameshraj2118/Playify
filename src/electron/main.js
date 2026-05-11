import { app, BrowserWindow, dialog, ipcMain, nativeImage, protocol } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import Store from 'electron-store';
import { initDatabase } from '../database/db.js';
import { libraryRepository } from '../database/repository.js';
import { scanFolders } from '../services/scanner.js';
import { createLibraryWatcher } from '../services/watcher.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);
const store = new Store({ name: 'playify-settings' });

let mainWindow;
let db;
let watcher;

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'playify-art',
    privileges: { standard: true, secure: true, supportFetchAPI: true },
  },
  {
    scheme: 'playify-audio',
    privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true },
  },
]);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1080,
    minHeight: 720,
    title: 'Playify',
    icon: path.join(__dirname, '../../assets/icon.png'),
    backgroundColor: '#05070b',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (isDev) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/index.html'));
  }
}

function broadcast(channel, payload) {
  if (!mainWindow?.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

function registerIpc() {
  const repo = () => libraryRepository(db);

  ipcMain.handle('settings:get', () => ({
    folders: store.get('folders', []),
    theme: store.get('theme', 'dark'),
    playback: store.get('playback', null),
  }));

  ipcMain.handle('settings:set', (_event, patch) => {
    Object.entries(patch).forEach(([key, value]) => store.set(key, value));
    return true;
  });

  ipcMain.handle('dialog:select-folders', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openDirectory', 'multiSelections'],
      title: 'Choose music folders',
    });
    if (result.canceled) return [];
    const existing = new Set(store.get('folders', []));
    result.filePaths.forEach((folder) => existing.add(folder));
    const folders = Array.from(existing);
    store.set('folders', folders);
    watcher?.close();
    watcher = createLibraryWatcher(folders, repo(), (event) => broadcast('library:changed', event));
    return folders;
  });

  ipcMain.handle('library:scan', async (_event, folders) => {
    const activeFolders = folders?.length ? folders : store.get('folders', []);
    const summary = await scanFolders(activeFolders, repo(), (event) => broadcast('library:scan-progress', event));
    watcher?.close();
    watcher = createLibraryWatcher(activeFolders, repo(), (event) => broadcast('library:changed', event));
    return summary;
  });

  ipcMain.handle('library:get', () => repo().getLibrary());
  ipcMain.handle('library:search', (_event, query) => repo().searchSongs(query));
  ipcMain.handle('song:toggle-favorite', (_event, songId) => repo().toggleFavorite(songId));
  ipcMain.handle('song:played', (_event, songId) => repo().markPlayed(songId));
  ipcMain.handle('playlists:create', (_event, name) => repo().createPlaylist(name));
  ipcMain.handle('playlists:delete', (_event, playlistId) => repo().deletePlaylist(playlistId));
  ipcMain.handle('playlists:add-song', (_event, playlistId, songId) => repo().addSongToPlaylist(playlistId, songId));
  ipcMain.handle('playlists:remove-song', (_event, playlistId, songId) => repo().removeSongFromPlaylist(playlistId, songId));
  ipcMain.handle('playlists:reorder', (_event, playlistId, songIds) => repo().reorderPlaylist(playlistId, songIds));
}

app.whenReady().then(() => {
  protocol.handle('playify-art', async (request) => {
    const filePath = new URL(request.url).searchParams.get('path');
    return new Response(nativeImage.createFromPath(filePath).toPNG(), {
      headers: { 'content-type': 'image/png' },
    });
  });

  protocol.handle('playify-audio', async (request) => {
    const filePath = new URL(request.url).searchParams.get('path');
    return createAudioResponse(filePath, request.headers.get('range'));
  });

  db = initDatabase(app.getPath('userData'));
  registerIpc();
  createWindow();

  const folders = store.get('folders', []);
  watcher = createLibraryWatcher(folders, libraryRepository(db), (event) => broadcast('library:changed', event));

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  watcher?.close();
  if (process.platform !== 'darwin') app.quit();
});

function createAudioResponse(filePath, rangeHeader) {
  if (!filePath || !fs.existsSync(filePath)) {
    return new Response('Audio file not found', { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const contentType = getAudioMimeType(filePath);

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    const start = match?.[1] ? Number(match[1]) : 0;
    const end = match?.[2] ? Number(match[2]) : fileSize - 1;
    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(filePath, { start, end });

    return new Response(Readable.toWeb(stream), {
      status: 206,
      headers: {
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Content-Length': String(chunkSize),
        'Content-Type': contentType,
      },
    });
  }

  const stream = fs.createReadStream(filePath);
  return new Response(Readable.toWeb(stream), {
    status: 200,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(fileSize),
      'Content-Type': contentType,
    },
  });
}

function getAudioMimeType(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.flac': 'audio/flac',
    '.aac': 'audio/aac',
    '.m4a': 'audio/mp4',
    '.ogg': 'audio/ogg',
  };
  return mimeTypes[extension] || 'application/octet-stream';
}
