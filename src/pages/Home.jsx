import { motion } from 'framer-motion';
import { FolderPlus, Play } from 'lucide-react';
import { SongTable } from '../components/library/SongTable.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';
import { usePlayerStore } from '../store/playerStore.js';
import { compactCount } from '../utils/format.js';

export function Home() {
  const { songs, albums, artists, recentlyPlayed, chooseFolders, searchQuery } = useLibraryStore();
  const playQueue = usePlayerStore((state) => state.playQueue);
  const visibleSongs = filterSongs(songs, searchQuery).slice(0, 30);
  const highlights = recentlyPlayed.length ? recentlyPlayed.slice(0, 6) : songs.slice(0, 6);

  return (
    <>
      <PageHeader eyebrow="Good session" title="Home">
        <button onClick={chooseFolders} className="flex h-11 items-center gap-2 rounded-full bg-acid px-5 font-bold text-ink transition hover:scale-105">
          <FolderPlus size={18} />
          Import folder
        </button>
      </PageHeader>

      <section className="grid grid-cols-3 gap-4">
        <Stat label="Songs" value={compactCount(songs.length)} />
        <Stat label="Albums" value={compactCount(albums.length)} />
        <Stat label="Artists" value={compactCount(artists.length)} />
      </section>

      <section className="mt-9">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-black">Recently in rotation</h2>
          <button onClick={() => playQueue(songs, 0)} className="grid h-11 w-11 place-items-center rounded-full bg-acid text-ink">
            <Play size={20} fill="currentColor" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {highlights.map((song, index) => (
            <motion.button
              key={song.id}
              onClick={() => playQueue(songs, songs.findIndex((item) => item.id === song.id))}
              className="flex min-w-0 items-center gap-4 rounded-lg bg-white/10 p-3 text-left transition hover:bg-white/[0.15]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <img src={song.artworkUrl || ''} alt="" className="h-16 w-16 rounded-md bg-acid/60 object-cover" />
              <div className="min-w-0">
                <div className="truncate font-bold">{song.title}</div>
                <div className="truncate text-sm text-slate-400">{song.artist}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="mt-9">
        <h2 className="mb-4 text-2xl font-black">All songs</h2>
        <SongTable songs={visibleSongs} />
      </section>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
      <div className="text-sm text-slate-400">{label}</div>
      <div className="mt-2 text-4xl font-black">{value}</div>
    </div>
  );
}

function filterSongs(songs, query) {
  if (!query) return songs;
  const q = query.toLowerCase();
  return songs.filter((song) => [song.title, song.artist, song.album, song.genre].some((value) => value?.toLowerCase().includes(q)));
}
