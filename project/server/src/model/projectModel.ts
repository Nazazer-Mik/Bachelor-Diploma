import { PageConfig } from "../dtos/pageDTO";
import { pool } from "./db";
import GroupModel from "./groupModel";

export type ProjectStatusDB =
  | "preparation"
  | "assessment"
  | "voting"
  | "ended"
  | "cancelled";

export interface Project {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status?: ProjectStatusDB;
  owner?: string;
}

export interface ReportParams {
  id: number;
  reportType: "full" | "shallow";
  reportFormat: "pdf" | "excel";
  overview: string;
  options: string;
  participants: string;
  results: string;
}

export interface ProjectDB {
  id: string;
  name: string;
  description: string;
  creation_date?: Date;
  start_date: Date;
  deadline_date: Date;
  status: ProjectStatusDB;
  anonymous?: boolean;
  owner_fk?: string;
  owner_not_participant?: boolean;
}

export interface SimpleEntity {
  id: string;
  name: string;
}

export interface UserWeight {
  id: number;
  name: string;
  weight: number;
}

export interface MemberData {
  userId: string;
  weight: string;
}

export interface ProjectOption {
  id: number;
  title: string;
  description: string;
  project_id_fk?: number;
  score?: number;
}

export interface ParticipantsReport {
  id: number;
  name: string;
  role: string;
  weights_submitted: string;
  votes_submitted: string;
}

export default class ProjectModel {
  static async getAllCurrent(
    search: string,
    userId: number
  ): Promise<ProjectDB[]> {
    const result = await pool.query(
      `SELECT id, name, description, start_date, deadline_date, status,
          (
        pr.owner_fk = $2 AND NOT EXISTS (
          SELECT 1
          FROM project_participants pp
          WHERE pp.user_id_fk = $2 
            AND pp.project_id_fk = pr.id
        )
      ) AS owner_not_participant
      FROM projects pr
      WHERE name ILIKE '%' || $1 || '%' AND status NOT IN ('ended', 'cancelled') 
      AND (owner_fk = $2 OR EXISTS (
        SELECT 1
        FROM project_participants pp
        INNER JOIN projects p ON pp.project_id_fk = p.id
        WHERE pp.user_id_fk = $2 AND p.status <> 'preparation' AND p.id = pr.id
      ));`,
      [search, userId]
    );
    return result.rows;
  }

  static async getOne(id: number): Promise<ProjectDB> {
    const result = await pool.query(`SELECT * FROM projects WHERE id=$1;`, [
      id,
    ]);
    return result.rows[0];
  }

  static async checkOwnerNotParticipant(projectId: number, userId: number) {
    const res = await pool.query(
      `SELECT (
        pr.owner_fk = $2 AND NOT EXISTS (
          SELECT 1
          FROM project_participants pp
          WHERE pp.user_id_fk = $2 
            AND pp.project_id_fk = pr.id
        )
      ) AS owner_not_participant FROM projects pr WHERE id=$1;`,
      [projectId, userId]
    );

    return res.rows[0].owner_not_participant;
  }

  static async getArchived(
    search: string,
    sort: string,
    pageSize: number,
    pageNumber: number,
    organizationId: number
  ) {
    let sortOption = "deadline_date DESC";
    if (sort === "oldest_date") {
      sortOption = "deadline_date ASC";
    } else if (sort === "title") {
      sortOption = "name";
    }

    const result = await pool.query(
      `SELECT p.id, p.name, p.description, p.deadline_date, p.status FROM projects p
      INNER JOIN users u ON u.id = owner_fk
      WHERE (p.name ILIKE '%' || $1 || '%') AND p.status IN ('ended', 'cancelled') AND u.organization_fk = $4
      ORDER BY ${sortOption}
      OFFSET $2
      LIMIT $3;`,
      [search, pageSize * (pageNumber - 1), pageSize, organizationId]
    );
    return result.rows;
  }

  static async countTotalAmountArchived(
    search: string,
    organizationId: number
  ) {
    const result = await pool.query(
      `SELECT COUNT(p.id) FROM projects p
      INNER JOIN users u ON u.id = owner_fk
      WHERE p.name ILIKE '%' || $1 || '%'
       AND p.status IN ('ended', 'cancelled')
       AND u.organization_fk = $2;`,
      [search, organizationId]
    );
    return result.rows[0].count;
  }

  static async countTotalAmountCurrent(search: string, organizationId: number) {
    const result = await pool.query(
      `SELECT COUNT(p.id) FROM projects p
      INNER JOIN users u ON u.id = owner_fk
      WHERE p.name ILIKE '%' || $1 || '%'
       AND p.status NOT IN ('ended', 'cancelled')
       AND u.organization_fk = $2;`,
      [search, organizationId]
    );
    return result.rows[0].count;
  }

  static async create(data: Project) {
    await pool.query(
      `INSERT INTO projects(name, description, creation_date, start_date, deadline_date, owner_fk, anonymous, status) \
       VALUES($1, $2, NOW(), $3, $4, $5, FALSE, 'preparation');`,
      [data.name, data.description, data.startDate, data.endDate, data.owner]
    );
    return;
  }

  static async getAllMembers(id: number): Promise<{ id: string }[]> {
    const res = await pool.query(
      `SELECT user_id_fk AS id FROM project_participants WHERE project_id_fk = $1;`,
      [id]
    );

    return res.rows;
  }

  static async getMembers(id: number, pageParams: PageConfig) {
    const res = await pool.query(
      `SELECT u.id AS id, u.first_name || ' ' || u.last_name AS name, pp.weight AS weight \
      FROM project_participants pp \
      INNER JOIN users u ON u.id = pp.user_id_fk \
      WHERE project_id_fk = $1 AND u.first_name || ' ' || u.last_name ILIKE '%' || $4 || '%' \
      ORDER BY u.first_name \
      OFFSET $2 \ 
      LIMIT $3;`,
      [
        id,
        (pageParams.pageNumber - 1) * pageParams.pageSize,
        pageParams.pageSize,
        pageParams.search,
      ]
    );

    const resTotal = await pool.query(
      `SELECT COUNT(*) \
      FROM project_participants pp \
      INNER JOIN users u ON u.id = pp.user_id_fk \
      WHERE project_id_fk = $1 AND u.first_name || ' ' || u.last_name ILIKE '%' || $2 || '%';`,
      [id, pageParams.search]
    );

    return { members: res.rows, total: resTotal.rows[0].count };
  }

  static async deleteMember(projectId: string, userId: string) {
    await pool.query(
      `DELETE FROM project_participants WHERE project_id_fk = $1 AND user_id_fk = $2;`,
      [projectId, userId]
    );
  }

  static async getAvailableUsers(
    projectId: number,
    search: string,
    organizationId: number
  ) {
    const res = await pool.query(
      `SELECT DISTINCT u.id AS id, u.first_name || ' ' || u.last_name AS name FROM users u
      LEFT JOIN project_participants pp ON u.id = pp.user_id_fk AND pp.project_id_fk = $1
      WHERE pp.project_id_fk IS NULL AND u.first_name || ' ' || u.last_name ILIKE '%' || $2 || '%' AND u.organization_fk = $3
      LIMIT 15;`,
      [projectId, search, organizationId]
    );

    return res.rows;
  }

  static async addMember(projectId: number, userId: number, weight: number) {
    await pool.query(
      `INSERT INTO project_participants (project_id_fk, user_id_fk, weight) \
      VALUES ($1, $2, $3) \
      ON CONFLICT (project_id_fk, user_id_fk) DO NOTHING;`,
      [projectId, userId, weight]
    );
  }

  static async addGroup(projectId: number, groupId: number, weight: number) {
    const users = await GroupModel.getAllMembers(groupId);
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      for (const u of users) await this.addMember(projectId, u.id!, weight);

      await client.query("COMMIT");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  }

  static async updateMember(projectId: number, userId: number, weight: number) {
    await pool.query(
      "UPDATE project_participants SET weight = $3 WHERE project_id_fk = $1 AND user_Id_fk = $2;",
      [projectId, userId, weight]
    );
  }

  static async deleteProject(projectId: number) {
    await pool.query("DELETE FROM projects WHERE id = $1;", [projectId]);
  }

  static async publishProject(projectId: number) {
    await pool.query(
      "UPDATE projects SET status='assessment', creation_date = NOW() WHERE id = $1;",
      [projectId]
    );
  }

  static async updateProjectStatus(projectId: number, status: string) {
    await pool.query("UPDATE projects SET status=$2 WHERE id = $1;", [
      projectId,
      status,
    ]);
  }

  static async createOption(
    projectId: number,
    title: string,
    description: string
  ) {
    await pool.query(
      `INSERT INTO project_options(project_id_fk, title, description) VALUES($1, $2, $3);`,
      [projectId, title, description]
    );
  }

  static async getAllOptions(projectId: number): Promise<ProjectOption[]> {
    const res = await pool.query(
      `SELECT id, title, description FROM project_options WHERE project_id_fk = $1;`,
      [projectId]
    );

    return res.rows;
  }

  static async deleteOption(projectId: number, optionId: number) {
    await pool.query(
      `DELETE FROM project_options WHERE project_id_fk = $1 and id = $2;`,
      [projectId, optionId]
    );
  }

  static async getAllVotes(projectId: number, userId: number) {
    const res = await pool.query(
      `
      SELECT po.id AS id, po.title AS title, po.description AS description, v.score AS score \
      FROM votes v \
      INNER JOIN project_options po ON po.id = v.option_id_fk \
      WHERE project_id_fk = $1 AND v.user_id_fk = $2
      ORDER BY po.title;`,
      [projectId, userId]
    );

    return res.rows;
  }

  static async checkParticipant(projectId: number, userId: number) {
    const res = await pool.query(`SELECT 1
    FROM project_participants
    WHERE user_id_fk = 18 AND project_id_fk = 28
    LIMIT 1;`);

    return res.rows.length > 0;
  }

  static async submitVote(projectId: number, userId: number) {
    await pool.query(
      `UPDATE project_participants SET votes_submitted = TRUE \
      WHERE project_id_fk = $1 AND user_id_fk = $2;`,
      [projectId, userId]
    );
  }

  static async checkEveryoneVoted(projectId: number): Promise<boolean> {
    const res = await pool.query(
      `SELECT BOOL_AND(votes_submitted) AS everyone_submitted FROM project_participants WHERE project_id_fk = $1;`,
      [projectId]
    );

    return res.rows[0].everyone_submitted;
  }

  static async getByStatus(status: ProjectStatusDB): Promise<ProjectDB[]> {
    return (
      await pool.query(`SELECT * FROM projects WHERE status = $1;`, [status])
    ).rows;
  }

  static async removeProject(projectId: number) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      await client.query("DELETE FROM users_weights WHERE project_id_fk = $1", [
        56,
      ]);
      await client.query(
        "DELETE FROM project_participants WHERE project_id_fk = $1",
        [56]
      );
      await client.query(
        `
    DELETE FROM votes
    WHERE option_id_fk IN (
      SELECT id FROM project_options WHERE project_id_fk = $1
    )`,
        [56]
      );
      await client.query(
        "DELETE FROM project_options WHERE project_id_fk = $1",
        [56]
      );
      await client.query("DELETE FROM projects WHERE id = $1", [56]);

      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  static async getParticipantsNumber(projectId: number) {
    const res = await pool.query(
      `SELECT COUNT(*) FILTER (WHERE votes_submitted = true) AS voted, COUNT(*) AS total 
      FROM project_participants WHERE project_id_fk = $1;`,
      [projectId]
    );

    return {
      voted: res.rows[0].voted,
      total: res.rows[0].total,
    };
  }

  static async getParticipantsWeights(
    projectId: number
  ): Promise<{ id: number; name: string; weight: number }[]> {
    return (
      await pool.query(
        `SELECT user_id_fk AS id, u.first_name || ' ' || u.last_name AS name, weight
      FROM project_participants
      INNER JOIN users u ON u.id = user_id_fk WHERE project_id_fk = $1;`,
        [projectId]
      )
    ).rows;
  }

  static async getUserVotes(
    projectId: number,
    userId: number
  ): Promise<{ option_id: number; title: string; score: number }[]> {
    return (
      await pool.query(
        `SELECT po.id AS option_id, po.title AS title, score FROM votes
    INNER JOIN project_options po ON po.id = option_id_fk
    WHERE user_id_fk = $2 AND po.project_id_fk = $1;`,
        [projectId, userId]
      )
    ).rows;
  }

  static async getVotesByOption(
    optionId: number
  ): Promise<{ user_id: number; score: number }[]> {
    return (
      await pool.query(
        `SELECT user_id_fk AS user_id, score FROM votes WHERE option_id_fk = $1;`,
        [optionId]
      )
    ).rows;
  }

  static async getAvgLength(organizationId: number) {
    return (
      await pool.query(
        `SELECT AVG(EXTRACT(EPOCH FROM (deadline_date - start_date)) / 86400) AS avg_length_days
      FROM projects
      INNER JOIN users u ON u.id = owner_fk
      WHERE u.organization_fk = $1;`,
        [organizationId]
      )
    ).rows[0].avg_length_days;
  }

  static async getProjectsPerDay(organizationId: number) {
    return (
      await pool.query(
        `SELECT creation_date::date AS creation_day, COUNT(*) AS project_count FROM projects
      INNER JOIN users u ON u.id = owner_fk
      WHERE status NOT IN ('cancelled', 'ended') AND creation_date + INTERVAL '31 days' > CURRENT_DATE AND u.organization_fk = $1
      GROUP BY creation_day ORDER BY creation_day;`,
        [organizationId]
      )
    ).rows;
  }

  static async getProjectsEnded(search: string, organizationId: number) {
    return (
      await pool.query(
        `SELECT p.id, p.name, p.description, p.deadline_date, COUNT(pp.user_id_fk) AS participants FROM projects p
      INNER JOIN project_participants pp ON pp.project_id_fk = p.id
      INNER JOIN users u ON u.id = owner_fk
      WHERE status = 'ended' AND name ILIKE '%' || $1 || '%' AND u.organization_fk = $2
      GROUP BY p.id;`,
        [search, organizationId]
      )
    ).rows;
  }

  static async getParticipantsReport(
    projectId: number
  ): Promise<ParticipantsReport[]> {
    return (
      await pool.query(
        `SELECT user_id_fk AS id, u.first_name || ' ' || u.last_name AS name,
      u.role AS role,
      CASE 
        WHEN weights_submitted THEN 'Yes' 
        ELSE 'No' 
      END AS weights_submitted,
      CASE 
        WHEN votes_submitted THEN 'Yes' 
        ELSE 'No' 
      END AS votes_submitted
      FROM project_participants
      INNER JOIN users u ON u.id = user_id_fk
      WHERE project_id_fk = $1;`,
        [projectId]
      )
    ).rows;
  }
}
