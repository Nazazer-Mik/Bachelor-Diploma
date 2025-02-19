import { pool } from "./db";

export default class ProjectModel {
  static async getAll(search: string) {
    const result = await pool.query(
      "SELECT id, name, description, deadline_date, status FROM projects WHERE name ILIKE '%' || $1 || '%';",
      [search]
    );
    return result.rows;
  }

  static async getOne(id: number) {
    const result = await pool.query("SELECT * FROM projects WHERE id=$1;", [
      id,
    ]);
    return result.rows[0];
  }

  static async getArchived(search: string, sort: string) {
    let sortOption = "deadline_date DESC";
    if (sort === "oldest_date") {
      sortOption = "deadline_date ASC";
    } else if (sort === "title") {
      sortOption = "name";
    }

    const result = await pool.query(
      `SELECT id, name, description, deadline_date, status FROM projects WHERE (name ILIKE '%' || $1 || '%') AND status IN ('Ended', 'Cancelled') ORDER BY ${sortOption};`,
      [search]
    );
    return result.rows;
  }
}
