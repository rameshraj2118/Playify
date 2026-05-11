import { useParams } from 'react-router-dom';
import { SongTable } from '../components/library/SongTable.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';

export function PlaylistDetails() {
  const { playlistId } = useParams();
  const playlist = useLibraryStore((state) => state.playlists.find((item) => item.id === playlistId));

  if (!playlist) {
    return <PageHeader eyebrow="Playlist" title="Not found" />;
  }

  return (
    <>
      <PageHeader eyebrow="Playlist" title={playlist.name} />
      <SongTable songs={playlist.songs || []} />
    </>
  );
}
