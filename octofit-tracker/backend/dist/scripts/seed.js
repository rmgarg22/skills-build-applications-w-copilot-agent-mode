"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Activity_1 = require("../models/Activity");
const LeaderboardEntry_1 = require("../models/LeaderboardEntry");
const Team_1 = require("../models/Team");
const User_1 = require("../models/User");
const Workout_1 = require("../models/Workout");
const MONGO_URI = 'mongodb://127.0.0.1:27017/octofit_db';
async function seedDatabase() {
    console.log('Seed the octofit_db database with test data');
    await mongoose_1.default.connect(MONGO_URI, { dbName: 'octofit_db' });
    await Promise.all([
        Activity_1.Activity.deleteMany({}),
        LeaderboardEntry_1.LeaderboardEntry.deleteMany({}),
        Team_1.Team.deleteMany({}),
        Workout_1.Workout.deleteMany({}),
        User_1.User.deleteMany({}),
    ]);
    const users = await User_1.User.create([
        {
            email: 'maya.chen@example.com',
            displayName: 'Maya Chen',
            profileBio: 'Morning runner training for a spring half marathon.',
        },
        {
            email: 'jordan.rivera@example.com',
            displayName: 'Jordan Rivera',
            profileBio: 'Cyclist who likes short high-intensity workouts.',
        },
        {
            email: 'sam.taylor@example.com',
            displayName: 'Sam Taylor',
            profileBio: 'Strength training beginner building a weekly routine.',
        },
        {
            email: 'priya.patel@example.com',
            displayName: 'Priya Patel',
            profileBio: 'Yoga and mobility fan focused on consistency.',
        },
    ]);
    const [maya, jordan, sam, priya] = users;
    await Team_1.Team.create([
        {
            name: 'OctoRunners',
            ownerId: maya._id,
            memberIds: [maya._id, priya._id],
        },
        {
            name: 'Core Crushers',
            ownerId: jordan._id,
            memberIds: [jordan._id, sam._id],
        },
    ]);
    await Activity_1.Activity.create([
        {
            userId: maya._id,
            kind: 'Outdoor Run',
            durationMinutes: 42,
            caloriesBurned: 430,
            completedAt: new Date('2026-06-01T12:30:00.000Z'),
        },
        {
            userId: jordan._id,
            kind: 'Spin Bike Intervals',
            durationMinutes: 30,
            caloriesBurned: 360,
            completedAt: new Date('2026-06-02T18:10:00.000Z'),
        },
        {
            userId: sam._id,
            kind: 'Full Body Strength',
            durationMinutes: 50,
            caloriesBurned: 310,
            completedAt: new Date('2026-06-03T21:00:00.000Z'),
        },
        {
            userId: priya._id,
            kind: 'Vinyasa Yoga',
            durationMinutes: 45,
            caloriesBurned: 180,
            completedAt: new Date('2026-06-04T06:45:00.000Z'),
        },
    ]);
    await LeaderboardEntry_1.LeaderboardEntry.create([
        { userId: maya._id, points: 1280, rank: 1 },
        { userId: jordan._id, points: 1125, rank: 2 },
        { userId: sam._id, points: 940, rank: 3 },
        { userId: priya._id, points: 875, rank: 4 },
    ]);
    await Workout_1.Workout.create([
        {
            userId: maya._id,
            title: 'Tempo Run Builder',
            difficulty: 'intermediate',
            suggestionReason: 'Builds sustained pace for upcoming race training.',
        },
        {
            userId: jordan._id,
            title: 'Twenty Minute HIIT Ride',
            difficulty: 'advanced',
            suggestionReason: 'Matches cycling preference with short interval blocks.',
        },
        {
            userId: sam._id,
            title: 'Foundational Strength Circuit',
            difficulty: 'beginner',
            suggestionReason: 'Introduces repeatable compound movement patterns.',
        },
        {
            userId: priya._id,
            title: 'Mobility Reset Flow',
            difficulty: 'beginner',
            suggestionReason: 'Supports recovery and consistency goals.',
        },
    ]);
    console.log('Inserted sample users, teams, activities, leaderboard entries, and workouts.');
}
seedDatabase()
    .catch((error) => {
    console.error('Failed to seed octofit_db:', error);
    process.exitCode = 1;
})
    .finally(async () => {
    await mongoose_1.default.disconnect();
});
