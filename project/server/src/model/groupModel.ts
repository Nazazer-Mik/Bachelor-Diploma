import { pool } from "./db";

export interface Group {
  id: number;
  name: string;
  description: string;
}

export default class GroupModel {
  static async getAll(search: string): Promise<Group[]> {
    const result = await pool.query(
      "SELECT * FROM groups WHERE name ILIKE '%' || $1 || '%';",
      [search]
    );
    return result.rows;
  }

  static async getMembersNumber(id: number): Promise<number> {
    const result = await pool.query(
      "SELECT COUNT(*) FROM group_members WHERE group_id_fk = $1;",
      [id]
    );
    return result.rows[0].count;
  }
}
