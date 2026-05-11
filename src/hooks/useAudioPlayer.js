import { useEffect } from 'react';
import { audioEngine } from '../player/audioEngine';
import { usePlayerStore } from '../store/playerStore';

export function useAudioPlayer() {
  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const volume = usePlayerStore((state) => state.volume);
  const next = usePlayerStore((state) => state.next);
  const setDuration = usePlayerStore((state) => state.setDuration);
  const setPosition = usePlayerStore((state) => state.setPosition);

  useEffect(() => {
    if (!currentTrack) return undefined;
    audioEngine.load(currentTrack, {
      volume,
      onEnd: next,
      onLoad: setDuration,
      onTick: setPosition,
    });
    audioEngine.play();
    window.playify.songs.markPlayed(currentTrack.id);
    return () => audioEngine.destroy();
  }, [currentTrack?.id]);

  useEffect(() => {
    if (!currentTrack) return;
    if (isPlaying) audioEngine.play();
    else audioEngine.pause();
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    audioEngine.setVolume(volume);
  }, [volume]);
}
