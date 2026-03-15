import { pool } from "../../db/pool";

type UserRow = {
  id: number;
  email: string;
  full_name: string;
  created_at: string;
};

export async function createUser(email: string, fullName: string): Promise<UserRow> {
  const query = `
    INSERT INTO users (email, full_name)
    VALUES ($1, $2)
    ON CONFLICT (email)
    DO UPDATE SET full_name = EXCLUDED.full_name, updated_at = NOW()
    RETURNING id, email, full_name, created_at
  `;
  const { rows } = await pool.query<UserRow>(query, [email, fullName]);
  return rows[0];
}
