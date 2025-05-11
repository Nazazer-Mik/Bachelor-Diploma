import { pool } from "./db";

export interface Votes {
  user_id_fk: number;
  option_id_fk: number;
  score: number;
}

const DEFAULT_SCORE = 100;

export default class VotesModel {
  static async createVote(optionId: number, memberId: number) {
    await pool.query(
      `INSERT INTO votes(user_id_fk, option_id_fk, score) VALUES($1, $2, $3);`,
      [memberId, optionId, DEFAULT_SCORE]
    );
  }

  static async updateVote(userId: number, optionId: number, score: number) {
    await pool.query(
      `UPDATE votes SET score = $3 WHERE user_id_fk = $1 AND option_id_fk = $2;`,
      [userId, optionId, score]
    );
  }
}
