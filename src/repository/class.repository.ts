import dayjs from "dayjs";
import { DatabaseSQLite } from "../data/database";
import { IClass, ICreateClass, IUpdateClass } from "../types/class.model";

interface ClassRow {
  id: string;
  school_id: string;
  name: string;
  shift: string;
  school_year: number;
  synced: number;
  created_at: string;
  updated_at: string;
}

function mapRow(row: ClassRow): IClass {
  return {
    id: row.id,
    schoolId: row.school_id,
    name: row.name,
    shift: row.shift as IClass["shift"],
    schoolYear: row.school_year,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class ClassRepository {
  constructor(private readonly sqLiteDB: DatabaseSQLite) {}

  async getBySchoolId(schoolId: string): Promise<IClass[]> {
    const db = await this.sqLiteDB.getDatabase();
    const rows = await db.getAllAsync<ClassRow>(
      `SELECT * FROM classes WHERE school_id = ? ORDER BY created_at DESC;`,
      [schoolId]
    );
    return rows.map(mapRow);
  }

  async getById(id: string): Promise<IClass | null> {
    const db = await this.sqLiteDB.getDatabase();
    const row = await db.getFirstAsync<ClassRow>(
      `SELECT * FROM classes WHERE id = ?;`,
      [id]
    );
    return row ? mapRow(row) : null;
  }

  async create(schoolId: string, data: ICreateClass): Promise<IClass> {
    const db = await this.sqLiteDB.getDatabase();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const now = dayjs().toISOString();

    await db.runAsync(
      `INSERT INTO classes (id, school_id, name, shift, school_year, synced, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?);`,
      [id, schoolId, data.name, data.shift, data.schoolYear, now, now]
    );

    const created = await this.getById(id);
    if (!created) throw new Error("Failed to create class");
    return created;
  }

  async update(id: string, data: IUpdateClass): Promise<IClass> {
    const db = await this.sqLiteDB.getDatabase();
    const now = dayjs().toISOString();

    const fields: string[] = [];
    const values: any[] = [];

    if (data.name !== undefined) {
      fields.push("name = ?");
      values.push(data.name);
    }
    if (data.shift !== undefined) {
      fields.push("shift = ?");
      values.push(data.shift);
    }
    if (data.schoolYear !== undefined) {
      fields.push("school_year = ?");
      values.push(data.schoolYear);
    }

    fields.push("synced = 0");
    fields.push("updated_at = ?");
    values.push(now);
    values.push(id);

    await db.runAsync(
      `UPDATE classes SET ${fields.join(", ")} WHERE id = ?;`,
      values
    );

    const updated = await this.getById(id);
    if (!updated) throw new Error("Failed to update class");
    return updated;
  }

  async delete(id: string): Promise<void> {
    const db = await this.sqLiteDB.getDatabase();
    await db.runAsync(`DELETE FROM classes WHERE id = ?;`, [id]);
  }

  async getUnsynced(): Promise<ClassRow[]> {
    const db = await this.sqLiteDB.getDatabase();
    return db.getAllAsync<ClassRow>(
      `SELECT * FROM classes WHERE synced = 0;`
    );
  }

  async markSynced(id: string): Promise<void> {
    const db = await this.sqLiteDB.getDatabase();
    await db.runAsync(`UPDATE classes SET synced = 1 WHERE id = ?;`, [id]);
  }
}
