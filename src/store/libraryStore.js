import { create } from 'zustand';

export const useLibraryStore = create((set, get) => ({
  songs: [],
  playlists: [],
  folderPlaylists: [],
  albums: [],
  artists: [],
  favorites: [],
  recentlyPlayed: [],
  folders: [],
  isScanning: false,
  scanProgress: null,
  searchQuery: '',

  async bootstrap() {
    const settings = await window.playify.settings.get();
    set({ folders: settings.folders || [] });
    await get().refresh();
    window.playify.library.onChanged(() => get().refresh());
    window.playify.library.onScanProgress((scanProgress) => set({ scanProgress }));
  },

  async refresh() {
    const library = await window.playify.library.get();
    set(library);
  },

  async chooseFolders() {
    const folders = await window.playify.settings.selectFolders();
    set({ folders });
    await get().scan(folders);
  },

  async scan(folders = get().folders) {
    set({ isScanning: true });
    try {
      await window.playify.library.scan(folders);
      await get().refresh();
    } finally {
      set({ isScanning: false, scanProgress: null });
    }
  },

  setSearchQuery(searchQuery) {
    set({ searchQuery });
  },

  async toggleFavorite(songId) {
    await window.playify.songs.toggleFavorite(songId);
    await get().refresh();
  },

  async createPlaylist(name) {
    await window.playify.playlists.create(name);
    await get().refresh();
  },

  async addSongToPlaylist(playlistId, songId) {
    await window.playify.playlists.addSong(playlistId, songId);
    await get().refresh();
  },
}));
