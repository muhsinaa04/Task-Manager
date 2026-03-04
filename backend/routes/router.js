import express from "express";
import { login ,forgotPassword,resetPassword } from "../controllers/login.js";
import { signup } from "../controllers/signup.js";
import {
  todoCreate,
  tododelete,
  todoEdit,
  todoList,
  reorderTodos,
  toggleComplete
} from "../controllers/todoController.js";
import { verifyToken } from "../utilities/jwt.js";
import passport from "passport";
import jwt from "jsonwebtoken";
import { getProfile } from "../controllers/profileController.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";
import profileRoutes from "./profileRoutes.js";



const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.post("/todoCreate", verifyToken, todoCreate);
router.get("/todos", verifyToken, todoList);
router.patch("/todoEdit/:id", verifyToken, todoEdit);
router.delete("/todoDelete/:id", verifyToken, tododelete);
router.put("/toggleComplete/:id", verifyToken, toggleComplete);
router.put("/reorder", verifyToken, reorderTodos);

router.get("/profile", verifyToken, getProfile);

router.use("/profile", profileRoutes);


router.get("/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.redirect(`http://localhost:5173/google-success?token=${token}`);
  }
);

export default router;
