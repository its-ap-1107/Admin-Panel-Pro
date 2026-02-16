const User = require("../models/User");
const Notification = require("../models/Notification");
const { getPagination, getPagingData } = require("../utils/pagination");
const { Op, Sequelize } = require("sequelize");

const getUsers = async (req, res) => {
    const { page, limit, sortBy, order, search } = req.query;
    const { limit: limitVal, offset } = getPagination(page, limit);

    let whereClause = {};
    if (search) {
        whereClause = {
            [Op.or]: [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
                { role: { [Op.like]: `%${search}%` } },
            ],
        };
    }

    let orderClause = [[sortBy || "createdAt", order || "DESC"]];

    if (["name", "email", "role"].includes(sortBy)) {
        orderClause = [[Sequelize.fn('lower', Sequelize.col(sortBy)), order || "ASC"]];
    }

    try {
        const data = await User.findAndCountAll({
            where: whereClause,
            limit: limitVal,
            offset,
            order: orderClause,
            attributes: { exclude: ["password"] },
        });

        const response = getPagingData(data, page, limitVal);
        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const approveUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (user) {
            user.isApproved = true;
            await user.save();

            res.json({ message: "User approved successfully", user });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.role = req.body.role || user.role;

            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            const userResponse = updatedUser.toJSON();
            delete userResponse.password;

            res.json(userResponse);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (user) {
            await user.destroy();
            res.json({ message: "User removed" });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ["password"] },
        });

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ["password"] },
        });

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

module.exports = {
    getUsers,
    getUserById,
    approveUser,
    updateUser,
    deleteUser,
    getUserProfile,
};
