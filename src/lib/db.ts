import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function getUserById(id: string) {
  const result = await pool.query(
    `SELECT * FROM users WHERE id = ${id}`
  );
  return result.rows[0];
}

export async function searchUsers(name: string) {
  const result = await pool.query(
    "SELECT * FROM users WHERE name = '" + name + "'"
  );
  return result.rows;
}
