"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("./config");
const database_1 = require("./config/database");
require("./models/User");
require("./models/Team");
require("./models/Activity");
require("./models/LeaderboardEntry");
require("./models/Workout");
const activities_1 = require("./routes/activities");
const leaderboard_1 = require("./routes/leaderboard");
const teams_1 = require("./routes/teams");
const users_1 = require("./routes/users");
const workouts_1 = require("./routes/workouts");
exports.app = (0, express_1.default)();
exports.app.use(express_1.default.json());
exports.app.get('/api/health', (_req, res) => {
    res.json({
        ok: true,
        service: 'octofit-tracker-backend',
        port: config_1.PORT,
        mongo: mongoose_1.default.connection.readyState,
    });
});
exports.app.get('/api/config', (_req, res) => {
    res.json({ baseUrl: config_1.baseUrl, mongoUri: database_1.MONGO_URI, mongoDb: database_1.MONGO_DB_NAME });
});
exports.app.use('/api/users', users_1.usersRouter);
exports.app.use('/api/teams', teams_1.teamsRouter);
exports.app.use('/api/activities', activities_1.activitiesRouter);
exports.app.use('/api/leaderboard', leaderboard_1.leaderboardRouter);
exports.app.use('/api/workouts', workouts_1.workoutsRouter);
exports.app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
});
