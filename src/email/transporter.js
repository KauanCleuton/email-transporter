import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});

transporter.verify().then(() => {
  console.log('SMTP transporter verified and ready to send messages');
}).catch((err) => {
  console.warn('Warning: SMTP transporter could not verify. Check .env and network.');
  console.error(err.message);
});

export default transporter;
