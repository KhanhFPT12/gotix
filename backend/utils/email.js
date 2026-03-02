const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  try {
    // Create reusable transporter object using the default SMTP transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_EMAIL, // generated ethereal user
        pass: process.env.SMTP_PASSWORD // generated ethereal password
      }
    });

    // Verify that required environment variables are set
    if (!process.env.SMTP_HOST || !process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
      throw new Error('SMTP configuration is incomplete. Please check your environment variables.');
    }

    // Define email options
    const mailOptions = {
      from: `"GoTix Support" <${process.env.SMTP_EMAIL}>`,
      to: options.email,
      subject: options.subject,
      html: options.html
    };

    // Send email
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email sending error:', error);
    // Re-throw the error so the calling function can handle it appropriately
    throw error;
  }
};

module.exports = sendEmail;