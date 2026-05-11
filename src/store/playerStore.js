import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const RepeatMode = {
  Off: 'off',
  One: 'one',
  All: 'all',
};

export const usePlayerStore = create(
  persist(
    (set, get) => ({
      currentTrack: null,
      queue: [],
      history: [],
      isPlaying: false,
      volume: 0.82,
      position: 0,
      duration: 0,
      shuffle: false,
      repeat: RepeatMode.Off,
      miniPlayer: false,
      fullscreenPlayer: false,

      playQueue(songs, startIndex = 0) {
        const currentTrack = songs[startIndex] || songs[0] || null;
        set({ queue: songs, currentTrack, isPlaying: Boolean(currentTrack), position: 0 });
      },

      setCurrentTrack(track) {
        set((state) => ({
          currentTrack: track,
          isPlaying: Boolean(track),
          position: 0,
          history: state.currentTrack ? [state.currentTrack, ...state.history].slice(0, 50) : state.history,
        }));
      },

      setPlaying(isPlaying) {
        set({ isPlaying });
      },

      setVolume(volume) {
        set({ volume });
      },

      setPosition(position) {
        set({ position });
      },

      setDuration(duration) {
        set({ duration });
      },

      toggleShuffle() {
        set((state) => ({ shuffle: !state.shuffle }));
      },

      cycleRepeat() {
        const current = get().repeat;
        set({ repeat: current === RepeatMode.Off ? RepeatMode.All : current === RepeatMode.All ? RepeatMode.One : RepeatMode.Off });
      },

      next() {
        const { queue, currentTrack, shuffle, repeat } = get();
        if (!queue.length) return;
        if (repeat === RepeatMode.One) {
          set({ position: 0, isPlaying: true });
          return;
        }
        const currentIndex = queue.findIndex((song) => song.id === currentTrack?.id);
        const nextIndex = shuffle ? Math.floor(Math.random() * queue.length) : currentIndex + 1;
        if (nextIndex >= queue.length) {
          if (repeat === RepeatMode.All) set({ currentTrack: queue[0], position: 0, isPlaying: true });
          else set({ isPlaying: false });
          return;
        }
        get().setCurrentTrack(queue[nextIndex]);
      },

      previous() {
        const { queue, currentTrack, history, position } = get();
        if (position > 5) {
          set({ position: 0 });
          return;
        }
        const previousTrack = history[0];
        if (previousTrack) {
          set({ currentTrack: previousTrack, history: history.slice(1), position: 0, isPlaying: true });
          return;
        }
        const currentIndex = queue.findIndex((song) => song.id === currentTrack?.id);
        if (currentIndex > 0) get().setCurrentTrack(queue[currentIndex - 1]);
      },

      toggleMiniPlayer() {
        set((state) => ({ miniPlayer: !state.miniPlayer }));
      },

      toggleFullscreenPlayer() {
        set((state) => ({ fullscreenPlayer: !state.fullscreenPlayer }));
      },
    }),
    {
      name: 'playify-player',
      partialize: (state) => ({
        currentTrack: state.currentTrack,
        queue: state.queue,
        volume: state.volume,
        shuffle: state.shuffle,
        repeat: state.repeat,
      }),
    },
  ),
);
