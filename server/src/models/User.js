const { DataTypes, Op } = require("sequelize");
const sequelize = require("../config/db");
const bcrypt = require("bcryptjs");

const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM("admin", "developer", "tester", "devops", "manager", "hr"),
        defaultValue: "developer",
    },
    isApproved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    slug: {
        type: DataTypes.STRING,
        unique: true,
    },
}, {
    hooks: {
        beforeCreate: async (user) => {
            if (user.password) {
                user.password = await bcrypt.hash(user.password, 10);
            }

            if (user.role) {
                const lastUser = await User.findOne({
                    where: {
                        role: user.role,
                        slug: { [Op.like]: `${user.role}-%` }
                    },
                    order: [['id', 'DESC']],
                    attributes: ['slug']
                });

                let nextNum = 1;
                if (lastUser && lastUser.slug) {
                    const parts = lastUser.slug.split('-');
                    const lastNum = parseInt(parts[parts.length - 1], 10);
                    if (!isNaN(lastNum)) {
                        nextNum = lastNum + 1;
                    }
                }
                user.slug = `${user.role}-${nextNum}`;
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed("password")) {
                user.password = await bcrypt.hash(user.password, 10);
            }

            if (user.changed("role")) {
                const lastUser = await User.findOne({
                    where: {
                        role: user.role,
                        slug: { [Op.like]: `${user.role}-%` }
                    },
                    order: [['id', 'DESC']],
                    attributes: ['slug']
                });

                let nextNum = 1;
                if (lastUser && lastUser.slug) {
                    const parts = lastUser.slug.split('-');
                    const lastNum = parseInt(parts[parts.length - 1], 10);
                    if (!isNaN(lastNum)) {
                        nextNum = lastNum + 1;
                    }
                }
                user.slug = `${user.role}-${nextNum}`;
            }
        },
    },
});

module.exports = User;
