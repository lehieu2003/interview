"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const app = (0, app_1.createApp)();
app.listen(env_1.env.port, () => {
    // Keep startup log concise for interview demo usage.
    console.log(`Server running at http://localhost:${env_1.env.port}`);
});
