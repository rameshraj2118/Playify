import { FolderPlus, RefreshCw, SlidersHorizontal, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { useLibraryStore } from '../store/libraryStore.js';

export function Settings() {
  const { folders, chooseFolders, scan, isScanning, scanProgress, createPlaylist } = useLibraryStore();

  return (
    <>
      <PageHeader eyebrow="Preferences" title="Settings" />
      <div className="grid gap-5">
        <section className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black">Music folders</h2>
              <p className="mt-1 text-sm text-slate-400">Choose local folders and Playify will scan and watch them.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={chooseFolders} className="flex h-10 items-center gap-2 rounded-full bg-acid px-4 font-bold text-ink">
                <FolderPlus size={17} />
                Add
              </button>
              <button onClick={() => scan()} className="flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 font-bold text-white">
                <RefreshCw size={17} className={isScanning ? 'animate-spin' : ''} />
                Scan
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {folders.map((folder) => (
              <div key={folder} className="flex items-center justify-between rounded-md bg-black/20 px-4 py-3 text-sm text-slate-300">
                <span className="truncate">{folder}</span>
                <Trash2 size={16} className="text-slate-500" />
              </div>
            ))}
            {!folders.length && <div className="rounded-md bg-black/20 px-4 py-6 text-center text-sm text-slate-500">No folders selected</div>}
          </div>
          {scanProgress && <div className="mt-4 text-sm text-slate-400">Scanning {scanProgress.imported || 0} of {scanProgress.total || 0}</div>}
        </section>

        <section className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-acid" />
            <div>
              <h2 className="text-xl font-black">Audio</h2>
              <p className="mt-1 text-sm text-slate-400">Gapless playback and equalizer hooks are prepared in the audio engine layer.</p>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
          <h2 className="text-xl font-black">Playlists</h2>
          <button onClick={() => createPlaylist(`Playlist ${Date.now().toString().slice(-4)}`)} className="mt-4 rounded-full bg-white px-4 py-2 font-bold text-ink">
            Create playlist
          </button>
        </section>
      </div>
    </>
  );
}
