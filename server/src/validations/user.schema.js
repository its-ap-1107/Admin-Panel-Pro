const yup = require('yup');

const updateUserSchema = yup.object({
    name: yup.string().trim(),
    email: yup.string().email("Invalid email format").trim().lowercase(),
    role: yup.mixed().oneOf(['admin', 'developer', 'manager', 'tester', 'devops', 'hr'], "Invalid role selection"),
    password: yup.string().min(6, "Password must be at least 6 characters").optional()
});

module.exports = {
    updateUserSchema
};
