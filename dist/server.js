"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const pool_1 = require("./db/pool");
const app = (0, app_1.createApp)();
const server = app.listen(env_1.env.port, () => {
    // Keep startup log concise for interview demo usage.
    console.log(`Server running at http://localhost:${env_1.env.port}`);
});
let shuttingDown = false;
async function gracefulShutdown(signal) {
    if (shuttingDown) {
        return;
    }
    shuttingDown = true;
    console.log(`${signal} received. Shutting down...`);
    server.close(async () => {
        try {
            await (0, pool_1.closePool)();
            console.log("HTTP server and DB pool closed.");
            process.exit(0);
        }
        catch (err) {
            console.error("Error during shutdown", err);
            process.exit(1);
        }
    });
}
process.on("SIGINT", () => {
    void gracefulShutdown("SIGINT");
});
process.on("SIGTERM", () => {
    void gracefulShutdown("SIGTERM");
});
