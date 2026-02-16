const User = require("../models/User");
const Notification = require("../models/Notification");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/emailService");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
};

const registerUser = async (req, res) => {
    let { name, email, password, role } = req.body;

    try {
        email = email?.trim().toLowerCase();
        name = name?.trim();

        if (!email || !password || !name) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }

        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
        });

        if (user) {

            await Notification.create({
                type: 'NEW_USER_REGISTRATION',
                message: `New user registration request: ${user.name} (${user.email})`,
                userId: user.id
            });

            const adminEmail = process.env.ADMIN_EMAIL;
            if (adminEmail) {
                try {
                    await sendEmail(
                        adminEmail,
                        "New User Registration Pending Approval",
                        `A new user ${name} (${email}) has registered and is waiting for approval.`,
                        `<p>A new user <strong>${name}</strong> (${email}) has registered and is waiting for approval.</p>`
                    );
                } catch (emailError) {
                    console.error("Failed to send admin notification email:", emailError.message);
                }
            }

            res.status(201).json({
                message: "User registered successfully. Please wait for admin approval.",
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.error("Registration Error:", error);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: error.errors.map(e => e.message).join(", ") });
        }
        res.status(500).json({ message: error.message || "Server Error" });
    }
};

const loginUser = async (req, res) => {
    let { email, password } = req.body;

    try {
        email = email?.trim().toLowerCase();

        const user = await User.findOne({ where: { email } });

        if (user && (await bcrypt.compare(password, user.password))) {
            if (!user.isApproved) {
                return res.status(401).json({ message: "Account not approved by admin yet." });
            }

            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id),
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

module.exports = {
    registerUser,
    loginUser,
};
