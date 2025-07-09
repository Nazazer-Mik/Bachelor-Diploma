import { PoolClient } from "pg";
import { pool } from "./db";
import CredentialsDTO from "../dtos/credentialsDTO";

export interface Credentials {
  email: string;
  password?: string;
  refreshToken?: string;
  activationLink?: string;
  active?: boolean;
  approved?: boolean;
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
      [c.email.toLowerCase(), c.hashedPassword, c.activationLink]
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

  static async updateRole(email: string, newRole: string) {
    await pool.query("UPDATE users SET role=$2 WHERE email_fk=$1;", [
      email,
      newRole,
    ]);
  }

  static async updateEmail(email: string, newEmail: string) {
    await pool.query("UPDATE credentials SET email=$2 WHERE email=$1;", [
      email,
      newEmail,
    ]);
  }

  static async updateFullName(
    email: string,
    newFirstName: string,
    newLastName: string
  ) {
    await pool.query(
      "UPDATE users SET first_name=$2, last_name=$3 WHERE email_fk=$1;",
      [email, newFirstName, newLastName]
    );
  }

  static async checkApproved(email: string) {
    const res = await pool.query(
      "SELECT approved FROM credentials WHERE email = $1;",
      [email]
    );

    return res.rows[0].approved;
  }

  static async approve(email: string) {
    await pool.query(
      "UPDATE credentials SET approved = TRUE WHERE email = $1;",
      [email]
    );
  }
}
