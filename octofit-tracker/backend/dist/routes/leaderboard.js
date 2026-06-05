"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaderboardRouter = void 0;
const LeaderboardEntry_1 = require("../models/LeaderboardEntry");
const resourceRouter_1 = require("./resourceRouter");
exports.leaderboardRouter = (0, resourceRouter_1.createResourceRouter)(LeaderboardEntry_1.LeaderboardEntry);
