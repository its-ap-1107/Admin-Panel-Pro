const yup = require('yup');

const registerSchema = yup.object({
    name: yup.string().required("Name is required").trim(),
    email: yup.string().email("Invalid email format").required("Email is required").trim().lowercase(),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
    role: yup.mixed().oneOf(['admin', 'developer', 'manager', 'tester', 'devops', 'hr'], "Invalid role selection")
});

const loginSchema = yup.object({
    email: yup.string().email("Invalid email format").required("Email is required").trim().lowercase(),
    password: yup.string().required("Password is required")
});

module.exports = {
    registerSchema,
    loginSchema
};
