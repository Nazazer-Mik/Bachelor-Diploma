import { pool } from "./db";
import { User } from "./userModel";

export interface Group {
  id: number;
  name: string;
  description: string;
  last_modified: string;
  members_number?: string;
}

export default class GroupModel {
  static async getAll(
    search: string,
    organizationId: number
  ): Promise<Group[]> {
    const result = await pool.query(
      `SELECT g.id, g.name, g.description, g.last_modified, COUNT(gm.user_id_fk) AS members_number
      FROM groups g
      INNER JOIN group_members gm ON gm.group_id_fk = id
      WHERE name ILIKE '%' || $1 || '%' AND g.organization_fk = $2
      GROUP BY g.id, g.name, g.description, g.last_modified;`,
      [search, organizationId]
    );
    return result.rows;
  }

  static async getOne(id: number): Promise<Group> {
    const result = await pool.query("SELECT * FROM groups WHERE id = $1;", [
      id,
    ]);
    return result.rows[0];
  }

  static async deleteOne(id: number) {
    await pool.query("DELETE FROM groups WHERE id = $1;", [id]);
  }

  static async getMembersNumber(id: number, search = ""): Promise<number> {
    const result = await pool.query(
      `SELECT COUNT(*)
       FROM group_members gm
       INNER JOIN users u on u.id = gm.user_id_fk
       WHERE gm.group_id_fk = $1 AND u.first_name || ' ' || u.last_name ILIKE '%' || $2 || '%';`,
      [id, search]
    );
    return result.rows[0].count;
  }

  static async getOwnersNumber(id: number): Promise<number> {
    const result = await pool.query(
      "SELECT COUNT(*) FROM group_members WHERE group_id_fk = $1 AND is_owner = TRUE;",
      [id]
    );
    return result.rows[0].count;
  }

  static async getAllMembers(id: number): Promise<User[]> {
    const result = await pool.query(
      `SELECT user_id_fk AS id, u.first_name || ' ' || u.last_name AS name, u.role, is_owner AS owner
       FROM group_members gm
       INNER JOIN users u on u.id = gm.user_id_fk
       WHERE gm.group_id_fk = $1;`,
      [id]
    );
    return result.rows;
  }

  static async getMembers(
    id: number,
    membersPerPage: number,
    page: number,
    search: string
  ): Promise<Group[]> {
    const result = await pool.query(
      `SELECT user_id_fk AS id, u.first_name || ' ' || u.last_name AS name, u.role, is_owner AS owner
       FROM group_members gm
       INNER JOIN users u on u.id = gm.user_id_fk
       WHERE gm.group_id_fk = $1 AND u.first_name || ' ' || u.last_name ILIKE '%' || $4 || '%'
       OFFSET $3 LIMIT $2;`,
      [id, membersPerPage, membersPerPage * (page - 1), search]
    );
    return result.rows;
  }

  static async getNotMembers(
    id: number,
    search: string,
    organizationId: number
  ): Promise<Group[]> {
    const result = await pool.query(
      `SELECT DISTINCT u.id AS id, u.first_name || ' ' || u.last_name AS name
      FROM users u
      LEFT JOIN group_members gm on u.id = gm.user_id_fk AND gm.group_id_fk = $1
      WHERE gm.group_id_fk IS NULL AND u.first_name || ' ' || u.last_name ILIKE '%' || $2 || '%' AND u.organization_fk = $3
      LIMIT 15;`,
      [id, search, organizationId]
    );
    return result.rows;
  }

  static async getUserPermissions(
    groupId: number,
    userId: number
  ): Promise<"not_member" | "member" | "owner"> {
    const result = await pool.query(
      `SELECT is_owner as owner FROM group_members
       WHERE group_id_fk = $1 AND user_id_fk = $2;`,
      [groupId, userId]
    );

    const row = result.rows[0];
    if (!row) return "not_member";

    const owner = row.owner;

    return owner ? "owner" : "member";
  }

  static async addMember(groupId: number, userId: number, isOwner: boolean) {
    await pool.query(
      `INSERT INTO group_members(group_id_fk, user_id_fk, is_owner) VALUES($1, $2, $3);`,
      [groupId, userId, isOwner]
    );
  }

  static async deleteMember(groupId: number, userId: number) {
    await pool.query(
      `DELETE FROM group_members WHERE group_id_fk = $1 AND user_id_fk = $2;`,
      [groupId, userId]
    );
  }

  static async updateLastModified(groupId: number) {
    await pool.query("UPDATE groups SET last_modified=NOW() WHERE id = $1;", [
      groupId,
    ]);
  }

  static async updateField(
    groupId: number,
    fieldName: string,
    newValue: string
  ) {
    await pool.query(`UPDATE groups SET ${fieldName}=$2 WHERE id=$1;`, [
      groupId,
      newValue,
    ]);
  }

  static async createGroup(
    name: string,
    description: string,
    organizationId: number
  ) {
    const res = await pool.query(
      `INSERT INTO groups(name, description, last_modified, organization_fk) VALUES($1, $2, NOW(), $3) RETURNING id;`,
      [name, description, organizationId]
    );

    return res.rows[0].id;
  }

  static async getAllSimple(search: string, organizationId: number) {
    return (
      await pool.query(
        "SELECT 'group-' || id AS id, name FROM groups WHERE name ILIKE '%' || $1 || '%' AND organization_fk = $2 LIMIT 10;",
        [search, organizationId]
      )
    ).rows;
  }

  static async getTotalNumber(organizationId: number) {
    return (
      await pool.query(
        "SELECT COUNT(*) AS total FROM groups WHERE organization_fk = $1;",
        [organizationId]
      )
    ).rows[0].total;
  }
}
