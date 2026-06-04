"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResourceRouter = createResourceRouter;
const express_1 = require("express");
function createResourceRouter(model) {
    const router = (0, express_1.Router)();
    router.get('/', async (_req, res, next) => {
        try {
            const items = await model.find().lean();
            res.json(items);
        }
        catch (error) {
            next(error);
        }
    });
    router.get('/:id', async (req, res, next) => {
        try {
            const item = await model.findById(req.params.id).lean();
            if (!item) {
                res.status(404).json({ message: 'Resource not found' });
                return;
            }
            res.json(item);
        }
        catch (error) {
            next(error);
        }
    });
    router.post('/', async (req, res, next) => {
        try {
            const item = await model.create(req.body);
            res.status(201).json(item);
        }
        catch (error) {
            next(error);
        }
    });
    router.put('/:id', async (req, res, next) => {
        try {
            const item = await model.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
                runValidators: true,
            });
            if (!item) {
                res.status(404).json({ message: 'Resource not found' });
                return;
            }
            res.json(item);
        }
        catch (error) {
            next(error);
        }
    });
    router.delete('/:id', async (req, res, next) => {
        try {
            const item = await model.findByIdAndDelete(req.params.id);
            if (!item) {
                res.status(404).json({ message: 'Resource not found' });
                return;
            }
            res.status(204).send();
        }
        catch (error) {
            next(error);
        }
    });
    return router;
}
