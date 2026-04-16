import dayjs from "dayjs";
import { DatabaseSQLite } from "../data/database";
import { ICreateSchool, ISchool, IUpdateSchool } from "../types/school.model";
import { IClass } from "../types/class.model";

interface SchoolRow {
  id: string;
  name: string;
  address: string;
  synced: number;
  created_at: string;
  updated_at: string;
}

export class SchoolRepository {
  constructor(private readonly sqLiteDB: DatabaseSQLite) {}

  async getAll(): Promise<ISchool[]> {
    const db = await this.sqLiteDB.getDatabase();
    const schools = await db.getAllAsync<SchoolRow>(
      `SELECT * FROM schools ORDER BY created_at DESC;`
    );

    const result: ISchool[] = [];
    for (const school of schools) {
      const classes = await db.getAllAsync<IClass>(
        `SELECT * FROM classes WHERE school_id = ? ORDER BY created_at DESC;`,
        [school.id]
      );
      result.push({
        id: school.id,
        name: school.name,
        address: school.address,
        classes,
        createdAt: school.created_at,
        updatedAt: school.updated_at,
      });
    }

    return result;
  }

  async getById(id: string): Promise<ISchool | null> {
    const db = await this.sqLiteDB.getDatabase();
    const school = await db.getFirstAsync<SchoolRow>(
      `SELECT * FROM schools WHERE id = ?;`,
      [id]
    );
    if (!school) return null;

    const classes = await db.getAllAsync<IClass>(
      `SELECT * FROM classes WHERE school_id = ? ORDER BY created_at DESC;`,
      [school.id]
    );

    return {
      id: school.id,
      name: school.name,
      address: school.address,
      classes,
      createdAt: school.created_at,
      updatedAt: school.updated_at,
    };
  }

  async create(data: ICreateSchool): Promise<ISchool> {
    const db = await this.sqLiteDB.getDatabase();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const now = dayjs().toISOString();

    await db.runAsync(
      `INSERT INTO schools (id, name, address, synced, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?);`,
      [id, data.name, data.address, now, now]
    );

    const school = await this.getById(id);
    if (!school) throw new Error("Failed to create school");
    return school;
  }

  async update(id: string, data: IUpdateSchool): Promise<ISchool> {
    const db = await this.sqLiteDB.getDatabase();
    const now = dayjs().toISOString();

    const fields: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) {
      fields.push("name = ?");
      values.push(data.name);
    }
    if (data.address !== undefined) {
      fields.push("address = ?");
      values.push(data.address);
    }

    fields.push("synced = 0");
    fields.push("updated_at = ?");
    values.push(now);
    values.push(id);

    await db.runAsync(
      `UPDATE schools SET ${fields.join(", ")} WHERE id = ?;`,
      values
    );

    const school = await this.getById(id);
    if (!school) throw new Error("Failed to update school");
    return school;
  }

  async delete(id: string): Promise<void> {
    const db = await this.sqLiteDB.getDatabase();
    await db.runAsync(`DELETE FROM classes WHERE school_id = ?;`, [id]);
    await db.runAsync(`DELETE FROM schools WHERE id = ?;`, [id]);
  }

  async getUnsynced(): Promise<SchoolRow[]> {
    const db = await this.sqLiteDB.getDatabase();
    return db.getAllAsync<SchoolRow>(
      `SELECT * FROM schools WHERE synced = 0;`
    );
  }

  async markSynced(id: string): Promise<void> {
    const db = await this.sqLiteDB.getDatabase();
    await db.runAsync(`UPDATE schools SET synced = 1 WHERE id = ?;`, [id]);
  }
}
