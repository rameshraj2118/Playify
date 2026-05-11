import { nanoid } from 'nanoid';

const now = () => new Date().toISOString();

export function libraryRepository(db) {
  const mapSong = (song) => ({
    ...song,
    favorite: Boolean(song.favorite),
    artworkUrl: song.artwork_path ? `playify-art://artwork?path=${encodeURIComponent(song.artwork_path)}` : null,
  });

  const songSelect = `
    SELECT songs.*, favorites.song_id IS NOT NULL AS favorite
    FROM songs
    LEFT JOIN favorites ON favorites.song_id = songs.id
  `;

  return {
    upsertSong(song) {
      db.prepare(`
        INSERT INTO songs (
          id, path, title, artist, album, genre, duration, artwork_path, folder, source_folder,
          format, track_no, year, added_at, updated_at
        ) VALUES (
          @id, @path, @title, @artist, @album, @genre, @duration, @artwork_path, @folder, @source_folder,
          @format, @track_no, @year, @added_at, @updated_at
        )
        ON CONFLICT(path) DO UPDATE SET
          title = excluded.title,
          artist = excluded.artist,
          album = excluded.album,
          genre = excluded.genre,
          duration = excluded.duration,
          artwork_path = excluded.artwork_path,
          folder = excluded.folder,
          source_folder = excluded.source_folder,
          format = excluded.format,
          track_no = excluded.track_no,
          year = excluded.year,
          updated_at = excluded.updated_at
      `).run({ id: nanoid(), added_at: now(), updated_at: now(), ...song });
    },

    removeSongByPath(filePath) {
      db.prepare('DELETE FROM songs WHERE path = ?').run(filePath);
    },

    getLibrary() {
      const songs = db.prepare(`${songSelect} ORDER BY artist COLLATE NOCASE, album COLLATE NOCASE, track_no`).all().map(mapSong);
      const playlists = db.prepare('SELECT * FROM playlists ORDER BY updated_at DESC').all();
      const playlistSongs = db.prepare(`
        SELECT playlist_songs.playlist_id, playlist_songs.position, songs.*
        FROM playlist_songs
        JOIN songs ON songs.id = playlist_songs.song_id
        ORDER BY playlist_songs.playlist_id, playlist_songs.position
      `).all();
      const recentlyPlayed = db.prepare(`
        ${songSelect}
        JOIN recently_played ON recently_played.song_id = songs.id
        ORDER BY recently_played.played_at DESC
        LIMIT 50
      `).all().map(mapSong);

      return {
        songs,
        playlists: playlists.map((playlist) => ({
          ...playlist,
          songs: playlistSongs.filter((entry) => entry.playlist_id === playlist.id).map(mapSong),
        })),
        favorites: songs.filter((song) => song.favorite),
        recentlyPlayed,
        albums: groupBy(songs, 'album'),
        artists: groupBy(songs, 'artist'),
        folderPlaylists: groupBySourceFolder(songs),
      };
    },

    searchSongs(query) {
      const q = `%${query.trim()}%`;
      return db.prepare(`
        ${songSelect}
        WHERE title LIKE ? OR artist LIKE ? OR album LIKE ? OR genre LIKE ?
        ORDER BY title COLLATE NOCASE
        LIMIT 100
      `).all(q, q, q, q).map(mapSong);
    },

    toggleFavorite(songId) {
      const exists = db.prepare('SELECT song_id FROM favorites WHERE song_id = ?').get(songId);
      if (exists) {
        db.prepare('DELETE FROM favorites WHERE song_id = ?').run(songId);
        return false;
      }
      db.prepare('INSERT INTO favorites (song_id, added_at) VALUES (?, ?)').run(songId, now());
      return true;
    },

    markPlayed(songId) {
      db.prepare('INSERT INTO recently_played (song_id, played_at) VALUES (?, ?)').run(songId, now());
      db.prepare('UPDATE songs SET play_count = play_count + 1 WHERE id = ?').run(songId);
      return true;
    },

    createPlaylist(name) {
      const playlist = { id: nanoid(), name, description: '', created_at: now(), updated_at: now() };
      db.prepare('INSERT INTO playlists (id, name, description, created_at, updated_at) VALUES (@id, @name, @description, @created_at, @updated_at)').run(playlist);
      return playlist;
    },

    deletePlaylist(playlistId) {
      db.prepare('DELETE FROM playlists WHERE id = ?').run(playlistId);
      return true;
    },

    addSongToPlaylist(playlistId, songId) {
      const row = db.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS next_position FROM playlist_songs WHERE playlist_id = ?').get(playlistId);
      db.prepare('INSERT OR IGNORE INTO playlist_songs (playlist_id, song_id, position, added_at) VALUES (?, ?, ?, ?)').run(playlistId, songId, row.next_position, now());
      db.prepare('UPDATE playlists SET updated_at = ? WHERE id = ?').run(now(), playlistId);
      return true;
    },

    removeSongFromPlaylist(playlistId, songId) {
      db.prepare('DELETE FROM playlist_songs WHERE playlist_id = ? AND song_id = ?').run(playlistId, songId);
      return true;
    },

    reorderPlaylist(playlistId, songIds) {
      const tx = db.transaction(() => {
        songIds.forEach((songId, position) => {
          db.prepare('UPDATE playlist_songs SET position = ? WHERE playlist_id = ? AND song_id = ?').run(position, playlistId, songId);
        });
        db.prepare('UPDATE playlists SET updated_at = ? WHERE id = ?').run(now(), playlistId);
      });
      tx();
      return true;
    },
  };
}

function groupBy(rows, key) {
  const map = new Map();
  rows.forEach((row) => {
    const label = row[key] || 'Unknown';
    if (!map.has(label)) map.set(label, []);
    map.get(label).push(row);
  });
  return Array.from(map.entries()).map(([name, songs]) => ({ name, songs }));
}

function groupBySourceFolder(songs) {
  const map = new Map();
  songs.forEach((song) => {
    const folder = song.source_folder || song.folder || 'Unknown Folder';
    if (!map.has(folder)) map.set(folder, []);
    map.get(folder).push(song);
  });

  return Array.from(map.entries()).map(([folderPath, folderSongs]) => ({
    id: `folder:${Buffer.from(folderPath).toString('base64url')}`,
    name: folderPath.split(/[\\/]/).filter(Boolean).pop() || folderPath,
    path: folderPath,
    songs: folderSongs,
    auto: true,
  }));
}
