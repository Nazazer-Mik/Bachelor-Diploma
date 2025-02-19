import { pool } from "./db";

export default class GroupModel {
  static async getAll(search: string) {
    const result = await pool.query(
      "SELECT * FROM groups WHERE name ILIKE '%' || $1 || '%';",
      [search]
    );
    return result.rows;
  }
}
