"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = require("../app");
const config_1 = require("../config");
const endpoints = [
    '/api/users/',
    '/api/teams/',
    '/api/activities/',
    '/api/leaderboard/',
    '/api/workouts/',
];
async function verifyData() {
    await mongoose_1.default.connect(config_1.MONGO_URI, { dbName: 'octofit_db' });
    const server = app_1.app.listen(0, '127.0.0.1');
    try {
        await new Promise((resolve) => {
            server.once('listening', resolve);
        });
        const { port } = server.address();
        for (const endpoint of endpoints) {
            const response = await fetch(`http://127.0.0.1:${port}${endpoint}`);
            if (!response.ok) {
                throw new Error(`${endpoint} returned HTTP ${response.status}`);
            }
            const body = (await response.json());
            if (!Array.isArray(body) || body.length === 0) {
                throw new Error(`${endpoint} did not return seeded records`);
            }
            console.log(`${endpoint} returned ${body.length} records`);
        }
    }
    finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) {
                    reject(error);
                    return;
                }
                resolve();
            });
        });
        await mongoose_1.default.disconnect();
    }
}
verifyData().catch((error) => {
    console.error('API data verification failed:', error);
    process.exitCode = 1;
});
