"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.teamsRouter = void 0;
const Team_1 = require("../models/Team");
const resourceRouter_1 = require("./resourceRouter");
exports.teamsRouter = (0, resourceRouter_1.createResourceRouter)(Team_1.Team);
