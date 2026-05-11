import { Mic2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';
import { usePlayerStore } from '../store/playerStore.js';

export function Artists() {
  const artists = useLibraryStore((state) => state.artists);
  const playQueue = usePlayerStore((state) => state.playQueue);

  return (
    <>
      <PageHeader eyebrow="Voices" title="Artists" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-5">
        {artists.map((artist) => (
          <button key={artist.name} onClick={() => playQueue(artist.songs, 0)} className="rounded-lg bg-white/[0.08] p-5 text-center transition hover:bg-white/[0.14]">
            <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-acid/80 to-berry/80">
              <Mic2 size={44} className="text-ink" />
            </div>
            <div className="mt-4 truncate font-bold">{artist.name}</div>
            <div className="text-sm text-slate-400">{artist.songs.length} songs</div>
          </button>
        ))}
      </div>
    </>
  );
}
