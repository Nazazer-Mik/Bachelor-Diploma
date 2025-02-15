import { PoolClient } from "pg";
import { pool } from "./db";

export interface Credentials {
  email: string;
  password: string;
  refreshToken?: string;
  activationLink?: string;
  active?: boolean;
}

export default class CredentialsModel {
  static async insertOne(c: Credentials, client: PoolClient) {
    await client.query(
      `INSERT INTO "credentials" ("email", "password", "refresh_token", "activationLink") VALUES ($1, $2, $3, $4);`,
      [c.email, c.password, c.refreshToken, c.activationLink]
    );
  }
}
