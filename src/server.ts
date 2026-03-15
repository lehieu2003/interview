import { createApp } from "./app";
import { env } from "./config/env";

const app = createApp();

app.listen(env.port, () => {
  // Keep startup log concise for interview demo usage.
  console.log(`Server running at http://localhost:${env.port}`);
});
