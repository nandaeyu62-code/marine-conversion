import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export const dataDir = resolve(process.env.DATA_DIR || 'data');
let connection: DatabaseSync | undefined;
export function database() {
  if (!connection) {
    mkdirSync(dataDir, { recursive: true });
    const db = new DatabaseSync(resolve(dataDir, 'marine.sqlite'));
    db.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS listings (id TEXT PRIMARY KEY, data TEXT NOT NULL, created TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS inquiries (id TEXT PRIMARY KEY, data TEXT NOT NULL, created TEXT NOT NULL, status TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS settings (id TEXT PRIMARY KEY, data TEXT NOT NULL);
    `);
    connection = db;
  }
  return connection;
}
export function sameOrigin(req: Request) {
  return req.headers.get('origin') === (process.env.SITE_ORIGIN || new URL(req.url).origin);
}
