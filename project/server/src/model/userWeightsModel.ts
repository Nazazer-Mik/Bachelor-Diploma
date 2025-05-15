import { pool } from "./db";

export interface UsersWeights {
  user_id_fk: number;
  voter_id_fk: number;
  project_id_fk: number;
  weight_from_voter: number;
}

export default class UserWeightsModel {
  static async insertOne(
    projectId: number,
    voterId: number,
    userId: number,
    weight: number
  ) {
    await pool.query(
      `INSERT INTO users_weights(user_id_fk, voter_id_fk, project_id_fk, weight_from_voter) \
        VALUES($1, $2, $3, $4);`,
      [userId, voterId, projectId, weight]
    );
  }

  static async getUserByVoter(
    projectId: number,
    voterId: number
  ): Promise<Pick<UsersWeights, "user_id_fk" | "weight_from_voter">[]> {
    const res = await pool.query(
      `SELECT user_id_fk, weight_from_voter \
      FROM users_weights WHERE project_id_fk = $1 AND voter_id_fk = $2;`,
      [projectId, voterId]
    );
    return res.rows;
  }

  static async updateUserWeight(
    projectId: number,
    voterId: number,
    userId: number,
    weight: number
  ) {
    await pool.query(
      `UPDATE users_weights SET weight_from_voter = $1 \ 
      WHERE project_id_fk = $2 AND voter_id_fk = $3 AND user_id_fk = $4;`,
      [weight, projectId, voterId, userId]
    );
  }

  static async submitWeights(projectId: number, userId: number) {
    await pool.query(
      `UPDATE project_participants SET weights_submitted = TRUE \ 
        WHERE project_id_fk = $1 AND user_id_fk = $2;`,
      [projectId, userId]
    );
  }

  static async checkSubmittedWeights(
    projectId: number,
    userId: number
  ): Promise<boolean> {
    const res = await pool.query(
      `SELECT weights_submitted AS submitted FROM project_participants \
      WHERE project_id_fk = $1 AND user_id_fk = $2;`,
      [projectId, userId]
    );

    return res.rows[0].submitted;
  }

  static async checkEveryoneSubmitted(projectId: number) {
    const res = await pool.query(
      `SELECT BOOL_AND(weights_submitted) AS everyone_submitted FROM project_participants WHERE project_id_fk = $1;`,
      [projectId]
    );

    return res.rows[0].everyone_submitted;
  }

  static async getAssignedWeights(
    projectId: number,
    userId: number
  ): Promise<{ id: number; weight: number }[]> {
    return (
      await pool.query(
        `SELECT voter_id_fk AS id, weight_from_voter AS weight FROM users_weights
        WHERE user_id_fk = $1 AND project_id_fk = $2;`,
        [userId, projectId]
      )
    ).rows;
  }
}
