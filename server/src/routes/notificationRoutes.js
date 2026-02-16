const express = require("express");
const { getNotifications, addNotification, updateNotification, deleteNotification } = require("../controllers/notificationController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getNotifications);
router.post("/", protect, addNotification);
router.put("/:id", protect, updateNotification);
router.delete("/:id", protect, deleteNotification);

module.exports = router;
