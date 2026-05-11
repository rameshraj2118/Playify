import { Music2 } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export function Artwork({ song, className }) {
  return (
    <div className={cn('grid shrink-0 place-items-center overflow-hidden rounded-md bg-gradient-to-br from-acid/80 via-mint/50 to-berry/70', className)}>
      {song?.artworkUrl ? (
        <img src={song.artworkUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        <Music2 className="text-ink/70" size={28} />
      )}
    </div>
  );
}
