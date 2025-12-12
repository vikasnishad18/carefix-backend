import express from "express";
import db from "../config/db.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { serviceId, scheduledAt, address } = req.body;

  await db.execute(
    "INSERT INTO bookings (userId, serviceId, scheduledAt, address) VALUES (?, ?, ?, ?)",
    [req.user.id, serviceId, scheduledAt, address]
  );

  res.json({ message: "Booking created" });
});

export default router;
