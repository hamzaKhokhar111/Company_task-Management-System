import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env

export const sendEmail = async (to, subject, message) => {
  try {
    // 🔥 Nodemailer transporter using .env
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // 465 ke liye true
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 🔥 Email send karna
    await transporter.sendMail({
      from: `"Company Task Manager" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: message,
    });

    console.log("Email sent successfully to:", to);
  } catch (err) {
    console.log("Error sending email:", err);
  }
};
