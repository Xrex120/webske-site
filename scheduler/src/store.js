import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedData } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let cached = null;
let writeChain = Promise.resolve();

/** Read the whole store, seeding demo data on first run. */
export async function getDb() {
  if (cached) return cached;
  try {
    cached = JSON.parse(await readFile(DB_FILE, 'utf8'));
  } catch {
    cached = seedData();
    await save();
    console.log(`[store] seeded demo practice data at ${DB_FILE}`);
  }
  return cached;
}

export async function save() {
  const snapshot = JSON.stringify(cached, null, 2);
  writeChain = writeChain.then(async () => {
    await mkdir(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.tmp`;
    await writeFile(tmp, snapshot);
    await rename(tmp, DB_FILE);
  });
  return writeChain;
}

/** Apply a change to the store and persist it before returning. */
export async function mutate(fn) {
  const db = await getDb();
  const result = await fn(db);
  await save();
  return result;
}
