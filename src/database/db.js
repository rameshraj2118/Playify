import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function initDatabase(userDataPath) {
  const dbPath = path.join(userDataPath, 'playify.db');
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  db.exec(schema);
  migrateDatabase(db);
  return db;
}

function migrateDatabase(db) {
  const columns = db.prepare('PRAGMA table_info(songs)').all().map((column) => column.name);
  if (!columns.includes('source_folder')) {
    db.prepare('ALTER TABLE songs ADD COLUMN source_folder TEXT').run();
    db.prepare('UPDATE songs SET source_folder = folder WHERE source_folder IS NULL').run();
  }
}
