const express = require("express");
const router = express.Router();
const {
    getUsers,
    getUserById,
    approveUser,
    updateUser,
    deleteUser,
    getUserProfile,
} = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const { admin } = require("../middleware/roleMiddleware");
const validate = require("../middleware/validationMiddleware");
const { updateUserSchema } = require("../validations/user.schema");

router.get("/profile", protect, getUserProfile);
router.get("/", protect, admin, getUsers);
router.get("/:id", protect, admin, getUserById);
router.patch("/:id/approve", protect, admin, approveUser);
router.put("/:id", protect, admin, validate(updateUserSchema), updateUser);
router.delete("/:id", protect, admin, deleteUser);

module.exports = router;
