

// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config();

// if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
//   throw new Error("Gmail credentials are missing from environment variables");
// }

// const transporter = nodemailer.createTransport({
//   // service: "gmail",
//   // auth: {
//   //   user: process.env.GMAIL_USER,
//   //   pass: process.env.GMAIL_APP_PASSWORD,
//   // },
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true,
//   auth: {
//     user: process.env.GMAIL_USER,
//     pass: process.env.GMAIL_APP_PASSWORD,
//   },
//   connectionTimeout: 15000,
//   greetingTimeout: 15000,
//   socketTimeout: 20000,
// });

// const sendemail = async ({ sendTo, subject, html }) => {
//   try {
//     const info = await transporter.sendMail({
//       from: `"NOURY" <${process.env.GMAIL_USER}>`,
//       to: sendTo,
//       subject,
//       html,
//     });

//     console.log("Email sent successfully:", info.messageId);
//     return info;

//   } catch (error) {
//     console.error("Email Sending Failed:", error);
//     throw error;
//   }
// };

// export default sendemail;










import dotenv from "dotenv";

dotenv.config();

const {
  GMAIL_USER,
  GMAIL_CLIENT_ID,
  GMAIL_CLIENT_SECRET,
  GMAIL_REFRESH_TOKEN,
} = process.env;

const requiredEnv = {
  GMAIL_USER,
  GMAIL_CLIENT_ID,
  GMAIL_CLIENT_SECRET,
  GMAIL_REFRESH_TOKEN,
};

for (const [key, value] of Object.entries(requiredEnv)) {
  if (!value) {
    throw new Error(`${key} is missing from environment variables`);
  }
}

const getAccessToken = async () => {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: GMAIL_CLIENT_ID,
      client_secret: GMAIL_CLIENT_SECRET,
      refresh_token: GMAIL_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Google OAuth Error: ${JSON.stringify(data)}`
    );
  }

  return data.access_token;
};

const sendemail = async ({ sendTo, subject, html }) => {
  try {
    const accessToken = await getAccessToken();

    const encodedSubject = `=?UTF-8?B?${Buffer.from(
      subject,
      "utf8"
    ).toString("base64")}?=`;

    const message = [
      `From: "NOURY" <${GMAIL_USER}>`,
      `To: ${sendTo}`,
      `Subject: ${encodedSubject}`,
      "MIME-Version: 1.0",
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      Buffer.from(html, "utf8").toString("base64"),
    ].join("\r\n");

    const raw = Buffer.from(message)
      .toString("base64url");

    const response = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ raw }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        `Gmail API Error: ${JSON.stringify(data)}`
      );
    }

    console.log("Email sent successfully:", data.id);

    return data;
  } catch (error) {
    console.error("Email Sending Failed:", error);
    throw error;
  }
};

export default sendemail;
