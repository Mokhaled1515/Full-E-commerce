

import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
  throw new Error("Gmail credentials are missing from environment variables");
}

const transporter = nodemailer.createTransport({
  // service: "gmail",
  // auth: {
  //   user: process.env.GMAIL_USER,
  //   pass: process.env.GMAIL_APP_PASSWORD,
  // },
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

const sendemail = async ({ sendTo, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"NOURY" <${process.env.GMAIL_USER}>`,
      to: sendTo,
      subject,
      html,
    });

    console.log("Email sent successfully:", info.messageId);
    return info;

  } catch (error) {
    console.error("Email Sending Failed:", error);
    throw error;
  }
};

export default sendemail;
