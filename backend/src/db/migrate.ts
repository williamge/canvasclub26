import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { db } from './client.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function runMigrations() {
  migrate(db, { migrationsFolder: join(__dirname, '../../migrations') });
  console.log('[db] migrations applied');
}
