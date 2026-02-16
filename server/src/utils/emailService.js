const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT == 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendEmail = async (to, subject, text, html) => {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn("  Email Service Warning: SMTP_USER or SMTP_PASS is missing in .env. Email sending skipped.");
        return null;
    }

    try {
        const info = await transporter.sendMail({
            from: process.env.SMTP_FROM || '"Admin"',
            to,
            subject,
            text,
            html,
        });
        console.log("Email sent: %s", info.messageId);
        return info;
    } catch (error) {
        console.error("Error sending email: ", error);
        return null;
    }
};

module.exports = sendEmail;
