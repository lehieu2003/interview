"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.closePool = closePool;
const pg_1 = require("pg");
const env_1 = require("../config/env");
exports.pool = new pg_1.Pool({
    connectionString: env_1.env.databaseUrl
});
exports.pool.on("error", (err) => {
    console.error("Unexpected database pool error", err);
});
async function closePool() {
    await exports.pool.end();
}
