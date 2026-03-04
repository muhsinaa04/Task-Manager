import User from "../models/userschema.js";
import Todo from "../models/todoschema.js";
import bcrypt from "bcryptjs";


//Get profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");

        const total = await Todo.countDocuments({ user: req.userId });
        const completed = await Todo.countDocuments({ user: req.userId, completed: true });
        const pending = await Todo.countDocuments({ user: req.userId, completed: false });

        const overdue = await Todo.countDocuments({
            user: req.userId,
            completed: false,
            date: { $lt: new Date() },
        });

        res.json({
            user,
            stats: { total, completed, pending, overdue },
        });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
};


//Update profile
export const updateProfile = async (req, res) => {
    const { name, email, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
        req.userId,
        { name, email, avatar },
        { new: true }
    ).select("-password");

    res.json(user);
};


//Change password
export const changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.userId);

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated" });
};
