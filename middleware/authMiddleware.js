import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.status(401).json({ error: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET, (err, data) => {
    if (err) return res.status(401).json({ error: "Invalid token" });

    req.user = data;
    next();
  });
}
