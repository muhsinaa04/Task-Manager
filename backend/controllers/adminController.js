import express from "express";
import User from "../models/userschema.js";
import Todo from "../models/todoschema.js";

export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password -resetPasswordToken -resetPasswordExpire");
        res.status(200).json({ success: true, data: users });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


export const getUserTodo = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.params.userId }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: todos });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


export const blockUser = async (req, res) => {
    try {
        
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ message: "User not found" });
        user.blocked = !user.blocked; // toggle
        await user.save();
        res.status(200).json({ success: true, data: user });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}


