import pg from "pg";
const { Pool } = pg;

export const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_IP,
  port: Number(process.env.DB_PORT),
  database: "takeavote",
});
