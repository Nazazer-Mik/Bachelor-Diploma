import { pool } from "./db";

export default class OrganizationModel {
  static async getAll() {
    const result = await pool.query("SELECT id, name FROM organizations;");
    return result.rows;
  }
}
