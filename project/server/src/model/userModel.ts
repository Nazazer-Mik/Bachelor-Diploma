import { PoolClient } from "pg";
import CredentialsModel, { Credentials } from "./credentialsModel";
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
  organization: string; // Name (Not ID)
}

export interface UserDataSafe {
  first_name: string;
  last_name: string;
  email: string;
  role: string;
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

  static async insertOne(user: UserDTO, client: PoolClient) {
    await client.query(
      `INSERT INTO "users" ("first_name", "last_name", "email_fk", "role", "organization_fk") VALUES ($1, $2, $3, $4, $5);`,
      [
        user.first_name,
        user.last_name,
        user.email,
        user.role,
        user.organization,
      ]
    );
  }

  // insert brand new user Transaction
  static async insertFullUser(user: UserDTO, c: Credentials) {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      await CredentialsModel.insertOne(c, client);
      await this.insertOne(user, client);

      await client.query("COMMIT");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  }

  static covertToSafe(user: UserDTO): UserDataSafe {
    return {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
    };
  }
}
