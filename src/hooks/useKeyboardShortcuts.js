import { useEffect } from 'react';
import { audioEngine } from '../player/audioEngine';
import { usePlayerStore } from '../store/playerStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (event) => {
      const store = usePlayerStore.getState();
      if (event.target instanceof HTMLInputElement) return;
      if (event.code === 'Space') {
        event.preventDefault();
        store.setPlaying(!store.isPlaying);
      }
      if (event.code === 'ArrowRight' && event.ctrlKey) store.next();
      if (event.code === 'ArrowLeft' && event.ctrlKey) store.previous();
      if (event.code === 'KeyM') store.toggleMiniPlayer();
      if (event.code === 'KeyF') store.toggleFullscreenPlayer();
      if (event.code === 'ArrowRight' && !event.ctrlKey) audioEngine.seek(store.position + 10);
      if (event.code === 'ArrowLeft' && !event.ctrlKey) audioEngine.seek(Math.max(0, store.position - 10));
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
