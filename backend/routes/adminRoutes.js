import express from "express";
import { verifyToken } from "../utilities/jwt.js";
import { getUsers } from "../controllers/adminController.js";
import { getUserTodo } from "../controllers/adminController.js";
import { blockUser } from "../controllers/adminController.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get("/users", verifyToken,isAdmin, getUsers)

router.get("/user-todos/:userId", verifyToken, getUserTodo)

router.patch("/block-user/:userId", verifyToken, blockUser)


export default router;
