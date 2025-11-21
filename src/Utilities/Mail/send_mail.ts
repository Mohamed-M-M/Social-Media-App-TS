import nodemailer from "nodemailer"
import type { MailOptions } from "nodemailer/lib/sendmail-transport/index.js"

export async function sendMail(mailOptions: MailOptions)
{
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.PASSWORD_USER
        }
    })
    await transporter.sendMail(mailOptions);
};