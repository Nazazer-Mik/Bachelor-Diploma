import { pool } from "./db";

export default class GroupModel {
  static async getAll() {
    const result = await pool.query("SELECT * FROM groups;");
    return result.rows;
  }
}
