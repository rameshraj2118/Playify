import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';
import { Artwork } from '../ui/Artwork.jsx';
import { PlayPauseButton } from './PlayPauseButton.jsx';

export function MiniPlayer() {
  const miniPlayer = usePlayerStore((state) => state.miniPlayer);
  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const toggleMiniPlayer = usePlayerStore((state) => state.toggleMiniPlayer);

  if (!miniPlayer || !currentTrack) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      className="glass fixed bottom-32 right-7 z-40 flex w-80 items-center gap-3 rounded-lg p-3 shadow-2xl"
    >
      <Artwork song={currentTrack} className="h-14 w-14" />
      <div className="min-w-0 flex-1">
        <div className="truncate font-bold">{currentTrack.title}</div>
        <div className="truncate text-sm text-slate-400">{currentTrack.artist}</div>
      </div>
      <PlayPauseButton />
      <button onClick={toggleMiniPlayer} className="rounded-full p-2 hover:bg-white/10"><X size={16} /></button>
    </motion.div>
  );
}
