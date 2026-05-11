import { SongTable } from '../components/library/SongTable.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';

export function Library() {
  const { songs, searchQuery } = useLibraryStore();
  const filtered = songs.filter((song) => !searchQuery || [song.title, song.artist, song.album].some((value) => value?.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <>
      <PageHeader eyebrow="Collection" title="Library" />
      <SongTable songs={filtered} />
    </>
  );
}
