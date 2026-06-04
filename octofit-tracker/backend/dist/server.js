"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
require("./models/User");
require("./models/Team");
require("./models/Activity");
require("./models/LeaderboardEntry");
require("./models/Workout");
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({
        ok: true,
        service: 'octofit-tracker-backend',
        port: PORT,
        mongo: mongoose_1.default.connection.readyState,
    });
});
app.get('/api/config', (_req, res) => {
    res.json({ baseUrl, mongoUri: MONGO_URI, mongoDb: 'octofit_db' });
});
async function startServer() {
    await mongoose_1.default.connect(MONGO_URI, { dbName: 'octofit_db' });
    app.listen(PORT, () => {
        console.log(`OctoFit backend listening on ${baseUrl}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
