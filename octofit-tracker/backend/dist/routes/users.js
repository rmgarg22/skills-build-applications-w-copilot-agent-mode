"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouter = void 0;
const User_1 = require("../models/User");
const resourceRouter_1 = require("./resourceRouter");
exports.usersRouter = (0, resourceRouter_1.createResourceRouter)(User_1.User);
