import { motion } from 'framer-motion';
import { Minimize2 } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';
import { Artwork } from '../ui/Artwork.jsx';
import { Visualizer } from './Visualizer.jsx';

export function FullscreenPlayer() {
  const state = usePlayerStore();
  const track = state.currentTrack;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[radial-gradient(circle_at_center,rgba(30,215,96,0.24),transparent_36%),#05070b] p-10"
    >
      <button onClick={state.toggleFullscreenPlayer} className="absolute right-8 top-8 rounded-full bg-white/10 p-3 hover:bg-white/20">
        <Minimize2 />
      </button>
      <div className="mx-auto grid h-full max-w-6xl grid-cols-[420px_1fr] items-center gap-14">
        <Artwork song={track} className="aspect-square w-full rounded-lg shadow-2xl" />
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-acid">Now playing</div>
          <h2 className="mt-4 text-7xl font-black tracking-normal">{track?.title || 'No track selected'}</h2>
          <div className="mt-4 text-2xl text-slate-300">{track?.artist}</div>
          <Visualizer active={state.isPlaying} />
        </div>
      </div>
    </motion.div>
  );
}
