"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
const pool_1 = require("../../db/pool");
async function createUser(email, fullName) {
    const query = `
    INSERT INTO users (email, full_name)
    VALUES ($1, $2)
    ON CONFLICT (email)
    DO UPDATE SET full_name = EXCLUDED.full_name, updated_at = NOW()
    RETURNING id, email, full_name, created_at
  `;
    const { rows } = await pool_1.pool.query(query, [email, fullName]);
    return rows[0];
}
