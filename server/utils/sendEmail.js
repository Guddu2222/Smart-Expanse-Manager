const { transporter } = require('./Email.config.js');
const { Verification_Email_Template, Welcome_Email_Template, Password_Reset_Email_Template } = require('./EmailTemplate.js');

const COMPANY_NAME = process.env.COMPANY_NAME || "Smart Expense Manager";

const sendVerificationEmail = async (email, verificationCode) => {
  try {
    const response = await transporter.sendMail({
      from: `"${COMPANY_NAME}" <${process.env.SMTP_EMAIL}>`,
      to: email, // list of receivers
      subject: "Verify your Email", // Subject line
      text: "Verify your Email", // plain text body
      html: Verification_Email_Template.replace("{verificationCode}", verificationCode)
    });
    console.log('Email sent successfully', response.messageId);
  } catch (error) {
    console.log('Email error', error);
  }
};

const sendWelcomeEmail = async (email, name) => {
  try {
    const response = await transporter.sendMail({
      from: `"${COMPANY_NAME}" <${process.env.SMTP_EMAIL}>`,
      to: email, // list of receivers
      subject: `Welcome to ${COMPANY_NAME}`, // Subject line
      text: "Welcome Email", // plain text body
      html: Welcome_Email_Template.replace("{name}", name)
    });
    console.log('Email sent successfully', response.messageId);
  } catch (error) {
    console.log('Email error', error);
  }
};

const sendPasswordResetEmail = async (email, resetLink) => {
  try {
    const response = await transporter.sendMail({
      from: `"${COMPANY_NAME}" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: `Reset Your Password - ${COMPANY_NAME}`,
      text: `Click the following link to reset your password: ${resetLink}`,
      html: Password_Reset_Email_Template.replace("{resetLink}", resetLink)
    });
    console.log('Password reset email sent successfully', response.messageId);
  } catch (error) {
    console.log('Password reset email error', error);
  }
};

module.exports = { sendVerificationEmail, sendWelcomeEmail, sendPasswordResetEmail };
