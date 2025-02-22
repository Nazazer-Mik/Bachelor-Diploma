import { pool } from "./db";

export interface Organization {
  id: number;
  name: string;
  domain: string;
}

export default class OrganizationModel {
  static async getAll() {
    const result = await pool.query("SELECT id, name FROM organizations;");
    return result.rows;
  }

  static async getByName(name: string): Promise<Organization> {
    const result = await pool.query(
      "SELECT id, name, domain FROM organizations WHERE name=$1;",
      [name]
    );
    return result.rows[0];
  }

  static async getById(id: number): Promise<Organization> {
    const result = await pool.query(
      "SELECT id, name, domain FROM organizations WHERE id=$1;",
      [id]
    );
    return result.rows[0];
  }
}
