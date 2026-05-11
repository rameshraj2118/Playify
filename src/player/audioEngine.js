import { Howl, Howler } from 'howler';

class AudioEngine {
  howl = null;
  timer = null;

  load(track, { volume, onEnd, onLoad, onTick }) {
    this.destroy();
    if (!track) return;

    this.howl = new Howl({
      src: [window.playify.songs.toAudioUrl(track.path)],
      html5: true,
      volume,
      preload: true,
      onload: () => {
        onLoad?.(this.howl.duration());
      },
      onend: onEnd,
      onloaderror: (_id, error) => {
        console.error('Playify failed to load audio', track.path, error);
      },
      onplayerror: (_id, error) => {
        console.error('Playify failed to play audio', track.path, error);
        this.howl?.once('unlock', () => this.howl?.play());
      },
    });

    this.timer = window.setInterval(() => {
      if (this.howl?.playing()) onTick?.(this.howl.seek());
    }, 400);
  }

  play() {
    this.howl?.fade(0, Howler.volume(), 120);
    this.howl?.play();
  }

  pause() {
    this.howl?.pause();
  }

  seek(position) {
    this.howl?.seek(position);
  }

  setVolume(volume) {
    this.howl?.volume(volume);
  }

  destroy() {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    this.howl?.unload();
    this.howl = null;
  }
}

export const audioEngine = new AudioEngine();
