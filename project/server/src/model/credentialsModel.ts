import { pool } from "./db";

export interface Credentials {
  email: string;
  password: string;
  refreshToken?: string;
  active?: boolean;
}

export default class CredentialsModel {
  static async insertOne(c: Credentials) {
    await pool.query(
      `INSERT INTO "credentials" ("email", "password", "refresh_token") VALUES ($1, $2, $3);`,
      [c.email, c.password, c.refreshToken]
    );
  }
}
