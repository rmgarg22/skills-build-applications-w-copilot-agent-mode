"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const config_1 = require("./config");
const database_1 = require("./config/database");
async function startServer() {
    await (0, database_1.connectDatabase)();
    app_1.app.listen(config_1.PORT, () => {
        console.log(`OctoFit backend listening on ${config_1.baseUrl}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
