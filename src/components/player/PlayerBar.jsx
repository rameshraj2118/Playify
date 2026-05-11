import { Maximize2, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { audioEngine } from '../../player/audioEngine.js';
import { usePlayerStore } from '../../store/playerStore.js';
import { formatTime } from '../../utils/format.js';
import { Artwork } from '../ui/Artwork.jsx';
import { PlayPauseButton } from './PlayPauseButton.jsx';

export function PlayerBar() {
  const state = usePlayerStore();

  return (
    <footer className="glass grid h-[104px] grid-cols-[1fr_1.4fr_1fr] items-center rounded-lg px-5">
      <div className="flex min-w-0 items-center gap-4">
        <Artwork song={state.currentTrack} className="h-16 w-16" />
        <div className="min-w-0">
          <div className="truncate font-bold">{state.currentTrack?.title || 'Nothing playing'}</div>
          <div className="truncate text-sm text-slate-400">{state.currentTrack?.artist || 'Import music to begin'}</div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-center gap-4">
          <button onClick={state.toggleShuffle} className={state.shuffle ? 'text-acid' : 'text-slate-400'}><Shuffle size={18} /></button>
          <button onClick={state.previous} className="text-white"><SkipBack size={22} fill="currentColor" /></button>
          <PlayPauseButton />
          <button onClick={state.next} className="text-white"><SkipForward size={22} fill="currentColor" /></button>
          <button onClick={state.cycleRepeat} className={state.repeat !== 'off' ? 'text-acid' : 'text-slate-400'}><Repeat size={18} /></button>
        </div>
        <div className="flex items-center gap-3 text-xs tabular-nums text-slate-500">
          <span className="w-10 text-right">{formatTime(state.position)}</span>
          <input
            type="range"
            min="0"
            max={state.duration || state.currentTrack?.duration || 0}
            value={state.position}
            onChange={(event) => {
              const position = Number(event.target.value);
              state.setPosition(position);
              audioEngine.seek(position);
            }}
            className="range h-1 flex-1"
          />
          <span className="w-10">{formatTime(state.duration || state.currentTrack?.duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-4">
        <Volume2 size={18} className="text-slate-400" />
        <input type="range" min="0" max="1" step="0.01" value={state.volume} onChange={(event) => state.setVolume(Number(event.target.value))} className="range w-28" />
        <button onClick={state.toggleFullscreenPlayer} className="rounded-full p-2 text-slate-300 hover:bg-white/10">
          <Maximize2 size={18} />
        </button>
      </div>
    </footer>
  );
}
