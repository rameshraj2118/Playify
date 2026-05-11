import { Search } from 'lucide-react';
import { useLibraryStore } from '../../store/libraryStore.js';

export function TopBar() {
  const query = useLibraryStore((state) => state.searchQuery);
  const setSearchQuery = useLibraryStore((state) => state.setSearchQuery);

  return (
    <header className="flex h-[72px] items-center justify-between px-7">
      <div>
        <div className="text-sm text-fog">Local music desktop</div>
        <div className="text-2xl font-black tracking-normal">Your sound, right here</div>
      </div>
      <label className="flex h-11 w-[360px] items-center gap-3 rounded-full bg-white/10 px-4 text-slate-300 ring-1 ring-white/10 focus-within:ring-acid/70">
        <Search size={18} />
        <input
          value={query}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search songs, artists, albums"
          className="w-full border-none bg-transparent text-sm text-white placeholder:text-slate-500 focus:ring-0"
        />
      </label>
    </header>
  );
}
