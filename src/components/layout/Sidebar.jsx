import { NavLink } from 'react-router-dom';
import { Album, Folder, Heart, Home, Library, Mic2, Settings, Sparkles } from 'lucide-react';
import logo from '../../assets/playify-logo.png';
import { useLibraryStore } from '../../store/libraryStore.js';
import { cn } from '../../utils/cn.js';

const nav = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/library', label: 'Library', icon: Library },
  { to: '/albums', label: 'Albums', icon: Album },
  { to: '/artists', label: 'Artists', icon: Mic2 },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const playlists = useLibraryStore((state) => state.playlists);
  const folderPlaylists = useLibraryStore((state) => state.folderPlaylists);

  return (
    <aside className="glass flex min-h-0 flex-col rounded-lg p-4">
      <div className="mb-7 flex items-center gap-3 px-2">
        <div className="h-11 w-11 overflow-hidden rounded-lg bg-black shadow-glow ring-1 ring-acid/40">
          <img src={logo} alt="Playify" className="h-full w-full object-cover" />
        </div>
        <div>
          <div className="text-xl font-black tracking-normal">Playify</div>
          <div className="text-xs uppercase tracking-[0.22em] text-fog">Offline</div>
        </div>
      </div>

      <nav className="space-y-1">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white',
                isActive && 'bg-white/[0.12] text-white',
              )
            }
          >
            <item.icon size={19} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 flex items-center justify-between px-2 text-sm font-bold text-white">
        Auto playlists
        <Folder size={16} className="text-acid" />
      </div>
      <div className="mt-3 max-h-40 overflow-y-auto pr-1">
        {folderPlaylists.map((folderPlaylist) => (
          <NavLink
            key={folderPlaylist.id}
            to={`/folder/${folderPlaylist.id.replace('folder:', '')}`}
            className="block truncate rounded-md px-3 py-2 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
            title={folderPlaylist.path}
          >
            {folderPlaylist.name}
          </NavLink>
        ))}
        {!folderPlaylists.length && <div className="px-3 py-4 text-sm text-slate-500">Import folders to create them</div>}
      </div>

      <div className="mt-6 flex items-center justify-between px-2 text-sm font-bold text-white">
        Playlists
        <Sparkles size={16} className="text-acid" />
      </div>
      <div className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1">
        {playlists.map((playlist) => (
          <NavLink
            key={playlist.id}
            to={`/playlist/${playlist.id}`}
            className="block truncate rounded-md px-3 py-2 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            {playlist.name}
          </NavLink>
        ))}
        {!playlists.length && <div className="px-3 py-4 text-sm text-slate-500">No playlists yet</div>}
      </div>
    </aside>
  );
}
