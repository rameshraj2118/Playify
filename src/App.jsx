import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppShell } from './components/layout/AppShell.jsx';
import { FullscreenPlayer } from './components/player/FullscreenPlayer.jsx';
import { MiniPlayer } from './components/player/MiniPlayer.jsx';
import { useAudioPlayer } from './hooks/useAudioPlayer.js';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts.js';
import { Albums } from './pages/Albums.jsx';
import { Artists } from './pages/Artists.jsx';
import { Favorites } from './pages/Favorites.jsx';
import { FolderPlaylistDetails } from './pages/FolderPlaylistDetails.jsx';
import { Home } from './pages/Home.jsx';
import { Library } from './pages/Library.jsx';
import { PlaylistDetails } from './pages/PlaylistDetails.jsx';
import { Settings } from './pages/Settings.jsx';
import { useLibraryStore } from './store/libraryStore.js';
import { usePlayerStore } from './store/playerStore.js';

export default function App() {
  const bootstrap = useLibraryStore((state) => state.bootstrap);
  const fullscreenPlayer = usePlayerStore((state) => state.fullscreenPlayer);

  useAudioPlayer();
  useKeyboardShortcuts();

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return (
    <>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/playlist/:playlistId" element={<PlaylistDetails />} />
          <Route path="/folder/:folderId" element={<FolderPlaylistDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
      <MiniPlayer />
      <AnimatePresence>{fullscreenPlayer && <FullscreenPlayer />}</AnimatePresence>
    </>
  );
}
