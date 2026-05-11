import { motion } from 'framer-motion';
import { Folder } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';
import { usePlayerStore } from '../store/playerStore.js';

export function Albums() {
  const albums = useLibraryStore((state) => state.albums);
  const folderPlaylists = useLibraryStore((state) => state.folderPlaylists);
  const playQueue = usePlayerStore((state) => state.playQueue);

  return (
    <>
      <PageHeader eyebrow="Grouped" title="Albums" />
      <section className="mb-9">
        <h2 className="mb-4 text-2xl font-black">Imported folder playlists</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {folderPlaylists.map((folderPlaylist) => (
            <Link
              key={folderPlaylist.id}
              to={`/folder/${folderPlaylist.id.replace('folder:', '')}`}
              className="flex min-w-0 items-center gap-4 rounded-lg bg-white/[0.08] p-4 transition hover:bg-white/[0.14]"
              title={folderPlaylist.path}
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-acid text-ink">
                <Folder size={24} fill="currentColor" />
              </div>
              <div className="min-w-0">
                <div className="truncate font-bold text-white">{folderPlaylist.name}</div>
                <div className="truncate text-sm text-slate-400">{folderPlaylist.songs.length} songs</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-5">
        {albums.map((album, index) => (
          <motion.button
            key={album.name}
            onClick={() => playQueue(album.songs, 0)}
            className="rounded-lg bg-white/[0.08] p-4 text-left transition hover:bg-white/[0.14]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
          >
            <img src={album.songs[0]?.artworkUrl || ''} alt="" className="aspect-square w-full rounded-md bg-gradient-to-br from-acid/70 to-berry/70 object-cover shadow-xl" />
            <div className="mt-4 truncate font-bold">{album.name}</div>
            <div className="truncate text-sm text-slate-400">{album.songs[0]?.artist || 'Unknown Artist'}</div>
          </motion.button>
        ))}
      </div>
    </>
  );
}
