import jwt from "jsonwebtoken";
import User from "../models/userschema.js";

export const token = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "1d" }
  );
};


export const verifyToken = async (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;
    console.log("HEADER:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(
      authHeader.split(" ")[1],
      process.env.JWT_SECRET_KEY
    );

    console.log("DECODED:", decoded);

    const user = await User.findById(decoded.id);
    console.log("DB USER:", user);

    req.user = user;
    req.userId = user._id;


    next();
  } catch (error) {
    console.log("TOKEN ERROR:", error.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

