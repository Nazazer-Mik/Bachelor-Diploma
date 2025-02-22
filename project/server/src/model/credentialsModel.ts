import { PoolClient } from "pg";
import { pool } from "./db";
import CredentialsDTO from "../dtos/credentialsDTO";

export interface Credentials {
  email: string;
  password?: string;
  refreshToken?: string;
  activationLink?: string;
  active?: boolean;
}

export default class CredentialsModel {
  static async getByEmail(email: string) {
    const result = await pool.query(
      "SELECT * FROM credentials WHERE email=$1;",
      [email]
    );
    return result.rows;
  }

  static async insertOne(c: CredentialsDTO, client: PoolClient) {
    await client.query(
      `INSERT INTO "credentials" ("email", "password", "activation_link") VALUES ($1, $2, $3);`,
      [c.email, c.hashedPassword, c.activationLink]
    );
  }

  static async replaceRefreshToken(email: string, token: string) {
    await pool.query(
      "UPDATE credentials SET refresh_token=$1 WHERE email=$2;",
      [token, email]
    );
  }

  static async removeRefreshToken(email: string) {
    await pool.query(
      "UPDATE credentials SET refresh_token=NULL WHERE email=$1;",
      [email]
    );
  }

  static async activateUser(activationLink: string) {
    await pool.query(
      "UPDATE credentials SET active=TRUE WHERE activation_link=$1;",
      [activationLink]
    );
  }

  static async getCredentialsByRefreshToken(
    refreshToken: string
  ): Promise<Credentials> {
    const result = await pool.query(
      "SELECT * FROM credentials WHERE refresh_token=$1;",
      [refreshToken]
    );
    return result.rows[0];
  }

  static async updatePassword(email: string, newPassword: string) {
    await pool.query("UPDATE credentials SET password=$2 WHERE email=$1;", [
      email,
      newPassword,
    ]);
  }
}
