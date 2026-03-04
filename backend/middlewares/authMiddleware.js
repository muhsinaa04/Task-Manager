import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ message: "No token" });

  const token = header.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

  req.userId = decoded.id;
  next();
};
