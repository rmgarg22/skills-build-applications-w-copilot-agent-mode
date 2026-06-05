"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workoutsRouter = void 0;
const Workout_1 = require("../models/Workout");
const resourceRouter_1 = require("./resourceRouter");
exports.workoutsRouter = (0, resourceRouter_1.createResourceRouter)(Workout_1.Workout);
