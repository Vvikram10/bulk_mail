import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  // secure: process.env.EMAIL_PORT === "465", // true if 465, false otherwise plz uncomment it
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Mailer config error:", error);
  } else {
    console.log("✅ Mailer is ready to send emails");
  }
});

export default transporter;
