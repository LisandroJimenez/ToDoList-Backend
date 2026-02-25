import { Schema, model } from "mongoose";

 const TaskSchema = Schema (
    {
        title : {
            type: String,
            required: [true, "Name is required"],
            maxLength: [25, "Can't exceed 25 characters"]
        },
        description:{
            type: String, 
            required: [true, "monto is required"]
        },
        status: {
            type: String,
            required: [true, 'status is required'],
            enum: ["pendiente", "en_proceso", "finalizado"]
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
)

export default model('Task', TaskSchema);   