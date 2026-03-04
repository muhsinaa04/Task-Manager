import mongoose, { Schema } from "mongoose";

const userschema = Schema({
    name: {
        type: String,
        min: 2,
        max: 30
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    phone: {
        type: Number,
        min: 10
    },

    googleId: {
        type: String,
        unique: true,
        sparse: true
    },

    password: {
        type: String,
        required: function () {
            return !this.googleId;
        }
    },
    avatar: {
        type: String,
        default: "https://i.imgur.com/6VBx3io.png",
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    blocked: {
        type: Boolean,
        default: false,
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpire: {
        type: Date
    },
    points: {
        type: Number,
        default: 0
    }

},
    { timestamps: true })

const User = mongoose.model("User", userschema);

export default User;