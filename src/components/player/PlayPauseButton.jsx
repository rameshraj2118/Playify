import { Pause, Play } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';

export function PlayPauseButton() {
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const setPlaying = usePlayerStore((state) => state.setPlaying);
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  return (
    <button
      disabled={!currentTrack}
      onClick={() => setPlaying(!isPlaying)}
      className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition hover:scale-105 disabled:opacity-50"
    >
      {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-0.5" />}
    </button>
  );
}
