import app from "./app.js";
import { ENVIRONMENT } from "./configs/environment.js";
import { pool } from "./database/pool.js";

try {
	await pool.query("SELECT 1");
	console.log(`Connected to MySQL database "${ENVIRONMENT.DB_NAME}"`);
} catch (error) {
	console.error(`Could not connect to MySQL: ${error.message}`);
	process.exit(1);
}

app.listen(ENVIRONMENT.PORT, (error) => {
	if (error) {
		console.error(`Could not start the server: ${error.message}`);
		process.exit(1);
	}
	console.log(`Server is running on port ${ENVIRONMENT.PORT}`);
});
