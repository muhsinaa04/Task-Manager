// import { verify } from "jsonwebtoken";
import Todo from "../models/todoschema.js";


export const todoCreate = async (req, res) => {

    try {
        // console.log("USER ID FROM TOKEN:", req.userId);
        // console.log("BODY:", req.body);

        const { title, description, category, date, priority } = req.body;
        // console.log(title, description, date)
        if (!title || !category) {
            return res.status(400).json({ message: "Title and category are required" });
        }
        const lastTodo = await Todo.findOne().sort({ order: -1 });
        const todo = new Todo({
            title, description, date, category, priority: priority || "Medium", completed: false, order: lastTodo ? lastTodo.order + 1 : 0, user: req.userId
        });
        await todo.save();
        res.status(200).json({ success: true, data: todo });
    } catch (error) {
        res.status(400).json({ message: "error creating todo" });
    }
}

export const tododelete = async (req, res) => {
    try {
        const { id } = req.params
        console.log(id)
        const deleteTodo = await Todo.deleteOne({ _id: id })

        const existTodo = await Todo.find()

        res.status(200).json({ success: true, data: existTodo, message: "succsess" })
    } catch (error) {
        res.status(400).json({ message: "incorrect password" });
    }
}


export const todoEdit = async (req, res) => {
    try {

        const { id } = req.params
        console.log(id)
        const editTodo = await Todo.findByIdAndUpdate({ _id: id }, req.body, { new: true });
        // const upadetedTodo=await Todo.find()

        res.status(200).json({ success: true, data: editTodo, message: "success" })

    } catch (error) {
        res.status(400).json({ success: false, message: "something wrong" })
    }
}


export const todoList = async (req, res) => {
    try {
        const { category } = req.query;

        const filter = {
            user: req.userId,
            ...(category && { category })
        };


        const todoList = await Todo.find(filter).sort({ order: 1 });
        res.status(200).json({ success: true, data: todoList });
    } catch (error) {
        res.status(400).json({ success: false, message: "something wrong" });
    }
};


export const toggleComplete = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findById(id);
        todo.completed = !todo.completed;

        await todo.save();
        res.status(200).json(todo);
    } catch (error) {
        res.status(400).json({ message: "error toggling status" });
    }
};


export const reorderTodos = async (req, res) => {
    try {
        const { items } = req.body;

        for (let i = 0; i < items.length; i++) {
            await Todo.findByIdAndUpdate(items[i]._id, { order: i });
        }

        res.json({ success: true });
    } catch (err) {
        res.status(400).json({ message: "reorder failed" });
    }
};
