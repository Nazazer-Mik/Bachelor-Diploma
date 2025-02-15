import { pool } from "./db";

export interface User {
  id?: number;
  first_name: string;
  last_name: string;
  email_fk?: string;
  role: string;
  organization_fk?: number;
  created?: string;
}

export interface UserDTO {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: string;
  organization: number;
}

export default class UserModel {
  static async getAll() {
    const result = await pool.query("SELECT * FROM users;");
    return result.rows;
  }

  static async getByEmail(email: string) {
    const result = await pool.query("SELECT * FROM users WHERE email_fk=$1;", [
      email,
    ]);
    return result.rows;
  }
}
