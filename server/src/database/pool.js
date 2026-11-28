import { ENVIRONMENT } from "../configs/environment.js";
import mysql from "mysql2/promise";

export const pool = mysql.createPool({
	host: ENVIRONMENT.DB_HOST,
	port: ENVIRONMENT.DB_PORT,
	user: ENVIRONMENT.DB_USER,
	password: ENVIRONMENT.DB_PASSWORD,
	database: ENVIRONMENT.DB_NAME,
	waitForConnections: ENVIRONMENT.DB_WAIT_FOR_CONNECTIONS,
	connectionLimit: ENVIRONMENT.DB_CONNECTION_LIMIT,
	queueLimit: ENVIRONMENT.DB_QUEUE_LIMIT,
	dateStrings: ["DATE"],
});
