import { pool } from "./db";

export default class ProjectModel {
  static async getAll() {
    const result = await pool.query(
      "SELECT id, name, description, deadline_date, status FROM projects;"
    );
    return result.rows;
  }

  static async getOne(id: number) {
    const result = await pool.query("SELECT * FROM projects WHERE id=$1;", [
      id,
    ]);
    return result.rows[0];
  }
}
