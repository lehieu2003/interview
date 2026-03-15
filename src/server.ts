import { createApp } from "./app";
import { env } from "./config/env";
import { closePool } from "./db/pool";

const app = createApp();

const server = app.listen(env.port, () => {
  // Keep startup log concise for interview demo usage.
  console.log(`Server running at http://localhost:${env.port}`);
});

let shuttingDown = false;

async function gracefulShutdown(signal: string) {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;

  console.log(`${signal} received. Shutting down...`);

  server.close(async () => {
    try {
      await closePool();
      console.log("HTTP server and DB pool closed.");
      process.exit(0);
    } catch (err) {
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
