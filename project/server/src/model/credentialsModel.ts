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
      `INSERT INTO "credentials" ("email", "password", "activationLink") VALUES ($1, $2, $3);`,
      [c.email, c.password, c.activationLink]
    );
  }
}
