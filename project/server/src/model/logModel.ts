import { pool } from "./db";

interface ILog {
  id: number;
  user_id_fk: number;
  action: string;
  time: string;
}

class LogsModel {
  static async createLog(userId: number, action: string) {
    await pool.query(`INSERT INTO logs(user_id_fk, action) VALUES($1, $2);`, [
      userId,
      action,
    ]);
  }

  static async createLogAnonymous(action: string) {
    await pool.query(`INSERT INTO logs(action) VALUES($1);`, [action]);
  }
}

export default LogsModel;
