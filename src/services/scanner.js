import fs from 'node:fs/promises';
import path from 'node:path';
import { parseFile, selectCover } from 'music-metadata';
import { nanoid } from 'nanoid';
import { isAudioFile } from './fileTypes.js';

export async function scanFolders(folders, repository, onProgress = () => {}) {
  const files = [];
  for (const folder of folders) {
    const folderFiles = await findAudioFiles(folder);
    files.push(...folderFiles.map((filePath) => ({ filePath, sourceFolder: folder })));
  }

  let imported = 0;
  let failed = 0;

  for (const item of files) {
    try {
      const song = await extractSongMetadata(item.filePath, item.sourceFolder);
      repository.upsertSong(song);
      imported += 1;
      onProgress({ filePath: item.filePath, imported, total: files.length });
    } catch (error) {
      failed += 1;
      onProgress({ filePath: item.filePath, error: error.message, imported, total: files.length });
    }
  }

  return { imported, failed, total: files.length };
}

export async function findAudioFiles(folder) {
  const found = [];

  async function walk(current) {
    let entries = [];
    try {
      entries = await fs.readdir(current, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) await walk(fullPath);
      if (entry.isFile() && isAudioFile(fullPath)) found.push(fullPath);
    }
  }

  await walk(folder);
  return found;
}

export async function extractSongMetadata(filePath, sourceFolder = path.dirname(filePath)) {
  const metadata = await parseFile(filePath, { duration: true });
  const common = metadata.common;
  const format = metadata.format;
  const stats = await fs.stat(filePath);
  const artworkPath = await persistArtwork(filePath, common.picture);

  return {
    path: filePath,
    title: common.title || path.basename(filePath, path.extname(filePath)),
    artist: common.artist || common.albumartist || 'Unknown Artist',
    album: common.album || 'Unknown Album',
    genre: common.genre?.join(', ') || '',
    duration: format.duration || 0,
    artwork_path: artworkPath,
    folder: path.dirname(filePath),
    source_folder: sourceFolder,
    format: format.container || path.extname(filePath).slice(1).toUpperCase(),
    track_no: common.track?.no || 0,
    year: common.year || null,
    added_at: stats.birthtime.toISOString(),
    updated_at: new Date().toISOString(),
  };
}

async function persistArtwork(filePath, pictures = []) {
  const cover = selectCover(pictures);
  if (!cover) return null;

  const artworkDir = path.join(path.dirname(filePath), '.playify-artwork');
  await fs.mkdir(artworkDir, { recursive: true });
  const extension = cover.format?.split('/').pop() || 'jpg';
  const output = path.join(artworkDir, `${nanoid()}.${extension}`);
  await fs.writeFile(output, cover.data);
  return output;
}
