import { Pool } from "pg";
import { env } from "../config/env";

export const pool = new Pool({
  connectionString: env.databaseUrl
});

pool.on("error", (err) => {
  console.error("Unexpected database pool error", err);
});

export async function closePool() {
  await pool.end();
}
