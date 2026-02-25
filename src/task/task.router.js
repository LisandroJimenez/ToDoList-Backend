import { Router } from "express";
import { getTask, createTask, GetTaskId, updateTask, deleteTask } from "./task.controller.js";

const router = Router()

router.get(
    '/tasks',
    getTask
)

router.post(
    '/',
    createTask
)

router.get(
    '/:id',
    GetTaskId
)

router.put(
    '/:id',
    updateTask
)
router.delete(
    '/:id',
    deleteTask
)
export default router