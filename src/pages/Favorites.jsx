import { Heart } from 'lucide-react';
import { SongTable } from '../components/library/SongTable.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';
import { usePlayerStore } from '../store/playerStore.js';

export function Favorites() {
  const favorites = useLibraryStore((state) => state.favorites);
  const playQueue = usePlayerStore((state) => state.playQueue);

  return (
    <>
      <PageHeader eyebrow="Saved" title="Favorites">
        <button onClick={() => playQueue(favorites, 0)} className="flex h-11 items-center gap-2 rounded-full bg-acid px-5 font-bold text-ink">
          <Heart size={18} fill="currentColor" />
          Play favorites
        </button>
      </PageHeader>
      <SongTable songs={favorites} />
    </>
  );
}
