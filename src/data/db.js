import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';

const sqlite = new SQLiteConnection(CapacitorSQLite);
const DB_NAME = 'grimoire';

export async function initDB() {
  let db;
  // Try to retrieve existing connection first
  try {
    db = await sqlite.retrieveConnection(DB_NAME);
  } catch (e) {
    // If not found, create a new one
    db = await sqlite.createConnection(DB_NAME, false, 'no-encryption', 1);
  }
  await db.open();

  await db.execute(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS companies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      updated_at TEXT
    );

    CREATE TABLE IF NOT EXISTS machines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_id INTEGER,
      name TEXT,
      description TEXT,
      updated_at TEXT,
      FOREIGN KEY(company_id) REFERENCES companies(id)
    );

    CREATE TABLE IF NOT EXISTS components (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      machine_id INTEGER,
      name TEXT,
      part_number TEXT,
      image TEXT,
      image_base64 TEXT,
      updated_at TEXT,
      FOREIGN KEY(machine_id) REFERENCES machines(id)
    );

    CREATE TABLE IF NOT EXISTS parts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      component_id INTEGER,
      name TEXT,
      part_number TEXT,
      drawing_no TEXT,
      locations TEXT,
      description TEXT,
      updated_at TEXT,
      FOREIGN KEY(component_id) REFERENCES components(id)
    );

    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      related_type TEXT,
      related_id INTEGER,
      filename TEXT,
      updated_at TEXT
    );
  `);

  return db;
}
