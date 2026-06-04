"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = require("./app");
const config_1 = require("./config");
async function startServer() {
    await mongoose_1.default.connect(config_1.MONGO_URI, { dbName: 'octofit_db' });
    app_1.app.listen(config_1.PORT, () => {
        console.log(`OctoFit backend listening on ${config_1.baseUrl}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
