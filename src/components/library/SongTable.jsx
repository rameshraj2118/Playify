import { motion } from 'framer-motion';
import { Clock3, Heart, MoreHorizontal, Play } from 'lucide-react';
import { useLibraryStore } from '../../store/libraryStore.js';
import { usePlayerStore } from '../../store/playerStore.js';
import { formatTime } from '../../utils/format.js';
import { Artwork } from '../ui/Artwork.jsx';

export function SongTable({ songs }) {
  const playQueue = usePlayerStore((state) => state.playQueue);
  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const toggleFavorite = useLibraryStore((state) => state.toggleFavorite);

  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-black/20">
      <div className="grid grid-cols-[52px_1.4fr_1fr_1fr_90px_52px] items-center border-b border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
        <span>#</span>
        <span>Title</span>
        <span>Album</span>
        <span>Genre</span>
        <span className="flex justify-end"><Clock3 size={15} /></span>
        <span />
      </div>
      {songs.map((song, index) => (
        <motion.div
          key={song.id}
          layout
          className="group grid grid-cols-[52px_1.4fr_1fr_1fr_90px_52px] items-center px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.08]"
          whileHover={{ x: 4 }}
        >
          <button
            onClick={() => playQueue(songs, index)}
            className="grid h-9 w-9 place-items-center rounded-full text-slate-500 transition hover:bg-acid hover:text-ink"
          >
            {currentTrack?.id === song.id ? <Play size={16} fill="currentColor" /> : <span>{index + 1}</span>}
          </button>
          <div className="flex min-w-0 items-center gap-3">
            <Artwork song={song} className="h-11 w-11" />
            <div className="min-w-0">
              <div className="truncate font-semibold text-white">{song.title}</div>
              <div className="truncate text-xs text-slate-500">{song.artist}</div>
            </div>
          </div>
          <div className="truncate text-slate-400">{song.album}</div>
          <div className="truncate text-slate-500">{song.genre || 'Unknown'}</div>
          <div className="text-right tabular-nums text-slate-500">{formatTime(song.duration)}</div>
          <div className="flex justify-end gap-1 opacity-0 transition group-hover:opacity-100">
            <button onClick={() => toggleFavorite(song.id)} className="rounded-full p-2 hover:bg-white/10">
              <Heart size={16} fill={song.favorite ? 'currentColor' : 'none'} className={song.favorite ? 'text-acid' : 'text-slate-400'} />
            </button>
            <button className="rounded-full p-2 hover:bg-white/10">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
