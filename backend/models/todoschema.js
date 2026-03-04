import mongoose, { Schema } from "mongoose";

const todoschema = Schema({
    title: {
        type: String,
        required: true,
        min: 2,
        max: 10
    },
    description: {
        type: String,
        min: 2,
        max: 50
    },
    date: {
        type: Date,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium",
    },
    category: {
        type: String,
        enum: ["Work", "Personal", "Urgent"],
        required: true,
    },
    order: {
        type: Number,
        default: 0,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },


},
    {
        timestamps: true
    })

const Todo = mongoose.model("Todo", todoschema);

export default Todo;