import { pool } from "./db";

export interface Credentials {
  email: string;
  password: string;
  refreshToken?: string;
}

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
    const result = await pool.query("SELECT id, name FROM organizations;");
    return result.rows;
  }
}
