import User from "../models/userschema.js"
import { comparePasswordFunction } from "../utilities/bcrypt.js";
import { token } from "../utilities/jwt.js";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import { error } from "console";


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existUser = await User.findOne({ email });

        console.log(existUser)

        if (!email || !password) {
            res.status(400).json({ message: "please enter data properly" })
            return;
        }

        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            res.status(400).json({ message: "enter email correctly" })
            return;
        }


        if (!existUser) {
            res.status(400).json({ message: "Please sign up first" });
            return;
        }

        const dehashedpassword = await comparePasswordFunction(password, existUser.password);

        if (!dehashedpassword) {
            res.status(400).json({ message: "incorrect password" });
            return;
        }



        const accesstoken = token(existUser);
        console.log(accesstoken);

        return res.status(200).json({
            success: true,
            accesstoken,
            user: {
                id: existUser._id,
                email: existUser.email,
                name: existUser.name,
                role: existUser.role
            },
            message: "successfully logged in",
        });

    } catch (error) {
        res.status(400).json({ message: "Something went wrong" })
    }
}


export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
        
        // const nodemailer = require("nodemailer");

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "Password Reset",
            text: `Click this link to reset password: ${resetUrl}`,
        });
        

        res.json({ message: "Reset link sent to email" });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong" });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { newPassword } = req.body;

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ message: "Token invalid or expired" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.json({ message: "Password reset successful" });

    } catch (error) {
        res.status(500).json({ message: "Error resetting password" });
    }
};