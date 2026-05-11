import chokidar from 'chokidar';
import { extractSongMetadata } from './scanner.js';
import { isAudioFile } from './fileTypes.js';

export function createLibraryWatcher(folders, repository, onChange = () => {}) {
  if (!folders?.length) {
    return { close() {} };
  }

  const watcher = chokidar.watch(folders, {
    ignored: /(^|[/\\])\../,
    ignoreInitial: true,
    persistent: true,
    awaitWriteFinish: {
      stabilityThreshold: 1200,
      pollInterval: 120,
    },
  });

  watcher.on('add', async (filePath) => {
    if (!isAudioFile(filePath)) return;
    try {
      const song = await extractSongMetadata(filePath, findSourceFolder(filePath, folders));
      repository.upsertSong(song);
      onChange({ type: 'added', filePath });
    } catch (error) {
      onChange({ type: 'error', filePath, error: error.message });
    }
  });

  watcher.on('unlink', (filePath) => {
    if (!isAudioFile(filePath)) return;
    repository.removeSongByPath(filePath);
    onChange({ type: 'removed', filePath });
  });

  return watcher;
}

function findSourceFolder(filePath, folders) {
  const normalizedPath = filePath.toLowerCase();
  return folders.find((folder) => normalizedPath.startsWith(folder.toLowerCase())) || undefined;
}
