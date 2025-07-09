import { PoolClient } from "pg";
import CredentialsModel from "./credentialsModel";
import { pool } from "./db";
import UserDTO from "../dtos/userDTO";
import CredentialsDTO from "../dtos/credentialsDTO";

export interface User {
  id?: number;
  first_name: string;
  last_name: string;
  email_fk?: string;
  role: string;
  organization_fk?: number;
  created?: string;
}

export default class UserModel {
  static async getAll() {
    const result = await pool.query("SELECT * FROM users;");
    return result.rows;
  }

  static async getByEmail(email: string): Promise<User[]> {
    const result = await pool.query("SELECT * FROM users WHERE email_fk=$1;", [
      email,
    ]);
    return result.rows;
  }

  static async getById(id: string): Promise<User[]> {
    const result = await pool.query("SELECT * FROM users WHERE id=$1;", [id]);
    return result.rows;
  }

  static async insertOne(user: UserDTO, client: PoolClient) {
    await client.query(
      `INSERT INTO "users" ("first_name", "last_name", "email_fk", "role", "organization_fk") VALUES ($1, $2, $3, $4, $5);`,
      [
        user.first_name,
        user.last_name,
        user.email.toLowerCase(),
        user.role,
        user.organizationId,
      ]
    );
  }

  // insert brand new user Transaction
  static async insertFullUser(user: UserDTO, credentials: CredentialsDTO) {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      await CredentialsModel.insertOne(credentials, client);
      await this.insertOne(user, client);

      await client.query("COMMIT");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  }

  static async getPagesMainData(
    pageNumber: number,
    pageSize: number,
    sort: string,
    search: string,
    organizationId: number
  ): Promise<
    (Omit<User, "organization_fk" | "created"> & { approved: boolean })[]
  > {
    const field = sort.toLowerCase().replace(" ", "_");

    const orderTypes = ["first_name", "last_name", "created"];
    const order = orderTypes.includes(field) ? field : "id";

    const result = await pool.query(
      `SELECT u.id, first_name, last_name, role, email_fk, c.approved AS approved FROM users u
      INNER JOIN credentials c ON c.email = email_fk
      WHERE (first_name ILIKE $3 || '%'
        OR last_name ILIKE $3 || '%'
        OR (first_name || ' ' || last_name) ILIKE '%' || $3 || '%')
        AND organization_fk = $4
      ORDER BY ${order}
      OFFSET $1
      LIMIT $2;`,
      [pageSize * (pageNumber - 1), pageSize, search, organizationId]
    );

    return result.rows;
  }

  static async countTotalAmount(search: string, organizationId: number) {
    const result = await pool.query(
      "SELECT COUNT(id) FROM users \
      WHERE (first_name ILIKE $1 || '%' \
       OR last_name ILIKE $1 || '%' \
       OR (first_name || ' ' || last_name) ILIKE '%' || $1 || '%') \
       AND organization_fk = $2;",
      [search, organizationId]
    );
    return result.rows[0].count;
  }

  static async countUnapprovedUsers(organizationId: number) {
    const result = await pool.query(
      `SELECT COUNT(id) FROM users \
      INNER JOIN credentials c ON c.email = email_fk
      WHERE c.approved = FALSE AND organization_fk = $1;`,
      [organizationId]
    );
    return result.rows[0].count;
  }
}
