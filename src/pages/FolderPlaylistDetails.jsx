import { useParams } from 'react-router-dom';
import { SongTable } from '../components/library/SongTable.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';
import { usePlayerStore } from '../store/playerStore.js';

export function FolderPlaylistDetails() {
  const { folderId } = useParams();
  const folderPlaylist = useLibraryStore((state) => state.folderPlaylists.find((item) => item.id === `folder:${folderId}`));
  const playQueue = usePlayerStore((state) => state.playQueue);

  if (!folderPlaylist) {
    return <PageHeader eyebrow="Auto playlist" title="Not found" />;
  }

  return (
    <>
      <PageHeader eyebrow="Imported folder" title={folderPlaylist.name}>
        <button onClick={() => playQueue(folderPlaylist.songs, 0)} className="h-11 rounded-full bg-acid px-5 font-bold text-ink">
          Play folder
        </button>
      </PageHeader>
      <div className="mb-5 truncate rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-slate-400">
        {folderPlaylist.path}
      </div>
      <SongTable songs={folderPlaylist.songs || []} />
    </>
  );
}
