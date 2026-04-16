import * as SQLite from 'expo-sqlite';

type SQLiteDatabaseType = SQLite.SQLiteDatabase;
type AsyncSQLiteDatabaseType = Promise<SQLiteDatabaseType>;

export class DatabaseSQLite {
  private db: AsyncSQLiteDatabaseType;

  constructor() {
    this.db = SQLite.openDatabaseAsync('schools-database').then(async db => {
      await this.init(db);
      return db;
    });
  }

  private async init(openDB: SQLiteDatabaseType) {
    try {
      await openDB.execAsync(`
        CREATE TABLE IF NOT EXISTS schools (
          id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          address TEXT NOT NULL,
          synced INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS classes (
          id TEXT PRIMARY KEY NOT NULL,
          school_id TEXT NOT NULL,
          name TEXT NOT NULL,
          shift TEXT NOT NULL,
          school_year INTEGER NOT NULL,
          synced INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
        );
      `);
    } catch (error) {
      console.error('Database init error:', error);
    }
  }

  async getDatabase(): AsyncSQLiteDatabaseType {
    return await this.db;
  }
}
