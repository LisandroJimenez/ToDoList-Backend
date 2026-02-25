import {response} from "express"
import Task from "./task.model.js";

export const getTask = async (req = request, res = response) => {
    try {
        const { limite = 10, desde = 0 } = req.query;
        const query = {  }
        const [total, tasks] = await Promise.all([
            Task.countDocuments(query),
            Task.find(query)
                .skip(Number(desde))
                .limit(Number(limite))
        ])

        res.status(200).json({
            success: true,
            total,
            tasks
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            msg: "Error al obtener usuarios",
            error
        })        
    }
}

export const createTask = async (req, res) =>{
    try {
        const data = req.body;

        const task = await Task.create({
            title: data.title,
            description: data.description,
            status: data.status,
        })
        return res.status(200).json({
            message: "task registered successfully",
            taskDetails: {
                task: task._id
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "task registration failed",
            error: error.message
        })
    }

}

export const GetTaskId = async (req, res) => {
    try {
        const { id } = req.params;

        const taskId = await Task.findById(id);

        if (!taskId) {
            return res.status(404).json({
                success: false,
                msg: 'Task not found'
            });
        }

        res.status(200).json({
            success: true, 
            msg: 'User found',
            taskId
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: 'Error getting task',
            error: error.message
        });
    }
}

export const updateTask = async (req , res = response) => {
    try {
        const { id } = req.params;
        const { _id, ...data } = req.body;



        const task = await Task.findByIdAndUpdate(id, data, { new: true });
        res.status(200).json({
            success: true,
            msg: 'Task Actualizado',
            task
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            msg: 'Errror al actualizar Task',
            error
        })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                msg: 'Task no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            msg: 'Tarea eliminada físicamente',
            task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            msg: 'Error al eliminar la tarea',
            error: error.message
        });
    }
}