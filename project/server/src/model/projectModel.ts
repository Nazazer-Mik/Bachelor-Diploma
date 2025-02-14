import { pool } from "./db";

export default class ProjectModel {
  static async getAll() {
    const result = await pool.query(
      "SELECT name, description, deadline_date, status FROM projects;"
    );
    return result.rows;
  }
}
