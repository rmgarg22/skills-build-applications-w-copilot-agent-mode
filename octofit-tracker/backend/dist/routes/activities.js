"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activitiesRouter = void 0;
const Activity_1 = require("../models/Activity");
const resourceRouter_1 = require("./resourceRouter");
exports.activitiesRouter = (0, resourceRouter_1.createResourceRouter)(Activity_1.Activity);
