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
}
