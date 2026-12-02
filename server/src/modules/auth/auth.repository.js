import { pool } from "../../database/pool.js";

export async function createUser({ name, email, passwordHash }) {
	const [result] = await pool.query(
		"INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
		[name, email, passwordHash],
	);
	return result.insertId;
}

export async function findActiveUserByEmail(email) {
	const [rows] = await pool.query(
		"SELECT id, name, email, password_hash AS passwordHash, is_active AS isActive FROM users WHERE email = ? AND is_active = 1",
		[email],
	);
	return rows[0];
}

export async function findActiveUserById(id) {
	const [rows] = await pool.query(
		"SELECT id, name, email FROM users WHERE id = ? AND is_active = 1",
		[id],
	);
	return rows[0];
}
