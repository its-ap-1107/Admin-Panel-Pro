const Notification = require("../models/Notification");
const User = require("../models/User");

const getNotifications = async (req, res) => {
    try {
        let whereClause = {};

        if (req.user.role !== 'admin') {
            if (req.user.role !== 'admin') {
                return res.json([]);
            }
        }

        const notifications = await Notification.findAll({
            where: whereClause,
            include: [{
                model: User,
                attributes: ['id', 'name', 'email', 'isApproved', 'createdAt'],
                required: true
            }],
            order: [['createdAt', 'DESC']],
        });

        res.json(notifications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const addNotification = async (req, res) => {
    try {
        const { type, message, userId } = req.body;

        const notification = await Notification.create({
            type,
            message,
            userId,
        });

        res.status(201).json(notification);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const updateNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id, {
            include: [{ model: User }]
        });

        if (notification) {
            notification.isApproved = true;
            await notification.save();

            if (notification.User) {
                notification.User.isApproved = true;
                await notification.User.save();
            }

            res.json(notification);
        } else {
            res.status(404).json({ message: "Notification not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);

        if (notification) {
            await notification.destroy();
            res.json({ message: "Notification removed" });
        } else {
            res.status(404).json({ message: "Notification not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

module.exports = {
    getNotifications,
    addNotification,
    updateNotification,
    deleteNotification,
};
