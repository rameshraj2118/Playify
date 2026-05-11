# Playify

Playify is an offline desktop music player built with Electron, React, Tailwind CSS, SQLite, Zustand, Howler.js, music-metadata, and chokidar.

## Features

- Secure Electron architecture with `contextBridge` preload APIs
- Local folder import and background scanning for MP3, WAV, FLAC, AAC, M4A, and OGG
- Metadata extraction for title, artist, album, genre, duration, and embedded artwork
- SQLite library with songs, playlists, playlist ordering, favorites, and recently played
- Real-time folder watching for new and deleted music files
- Zustand playback state with queue, shuffle, repeat, volume, seek, and persistence
- Howler.js audio engine with smooth fades and reusable controls
- Spotify-inspired desktop UI with animated navigation, cards, lists, mini player, and fullscreen player
- Local LRC lyric lookup support beside matching audio files

## Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run package
```

`electron-builder` outputs installers to `release/`.

## Project Structure

```text
src/
  assets/
  components/
  database/
  electron/
  hooks/
  pages/
  player/
  services/
  store/
  utils/
```

## Notes

Native SQLite packages can require rebuilds for Electron. If your install reports a native module mismatch, run:

```bash
npx electron-builder install-app-deps
```

## Architecture

- `src/electron`: secure main process, preload bridge, IPC, folder dialog, app lifecycle
- `src/database`: SQLite schema and repository API
- `src/services`: music file discovery, metadata extraction, artwork cache, chokidar watcher, lyrics parsing
- `src/store`: Zustand library and player stores
- `src/player`: Howler.js playback engine
- `src/components`: layout, library views, player controls, fullscreen player, visualizer
- `src/pages`: Home, Library, Albums, Artists, Favorites, Playlist Details, Settings

## Packaging

```bash
npm run package
```

Targets are configured for:

- Windows: NSIS installer
- macOS: DMG
- Linux: AppImage

For CI packaging, run `npm ci`, then `npx electron-builder install-app-deps`, then `npm run package`.
