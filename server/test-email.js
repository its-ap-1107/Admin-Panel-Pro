const sendEmail = require('./src/utils/emailService');
const dotenv = require('dotenv');

dotenv.config();

console.log("Testing Email Service...");
console.log(`SMTP_HOST: ${process.env.SMTP_HOST}`);
console.log(`SMTP_USER: ${process.env.SMTP_USER}`);
console.log(`ADMIN_EMAIL: ${process.env.ADMIN_EMAIL}`);

const testEmail = async () => {
    if (!process.env.ADMIN_EMAIL) {
        console.error("❌ ADMIN_EMAIL is missing in .env");
        return;
    }

    console.log(`Attempting to send test email to ${process.env.ADMIN_EMAIL}...`);

    const result = await sendEmail(
        process.env.ADMIN_EMAIL,
        "Test Email from User Management System",
        "This is a test email to verify that the SMTP service is configured correctly.",
        "<h1>Test Email</h1><p>This is a test email to verify that the <strong>SMTP service</strong> is configured correctly.</p>"
    );

    if (result) {
        console.log("✅ Use case passed: Email configuration is valid.");
    } else {
        console.error("❌ Use case failed: Email could not be sent. Check your credentials.");
    }
};

testEmail();
