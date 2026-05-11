const { contextBridge, ipcRenderer } = require('electron');
const { pathToFileURL } = require('node:url');

const invoke = (channel, ...args) => ipcRenderer.invoke(channel, ...args);
const subscribe = (channel, callback) => {
  const listener = (_event, payload) => callback(payload);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
};

contextBridge.exposeInMainWorld('playify', {
  settings: {
    get: () => invoke('settings:get'),
    set: (patch) => invoke('settings:set', patch),
    selectFolders: () => invoke('dialog:select-folders'),
  },
  library: {
    get: () => invoke('library:get'),
    scan: (folders) => invoke('library:scan', folders),
    search: (query) => invoke('library:search', query),
    onChanged: (callback) => subscribe('library:changed', callback),
    onScanProgress: (callback) => subscribe('library:scan-progress', callback),
  },
  songs: {
    toggleFavorite: (songId) => invoke('song:toggle-favorite', songId),
    markPlayed: (songId) => invoke('song:played', songId),
    toFileUrl: (filePath) => pathToFileURL(filePath).toString(),
    toAudioUrl: (filePath) => `playify-audio://track?path=${encodeURIComponent(filePath)}`,
  },
  playlists: {
    create: (name) => invoke('playlists:create', name),
    delete: (playlistId) => invoke('playlists:delete', playlistId),
    addSong: (playlistId, songId) => invoke('playlists:add-song', playlistId, songId),
    removeSong: (playlistId, songId) => invoke('playlists:remove-song', playlistId, songId),
    reorder: (playlistId, songIds) => invoke('playlists:reorder', playlistId, songIds),
  },
});
