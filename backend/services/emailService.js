import nodemailer from "nodemailer";

const createTransporter = () =>
  nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT == 465,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

export const sendEmail = async ({ to, subject, html }) => {
  if (process.env.NODE_ENV === "development" && !process.env.EMAIL_USER) {
    console.log(`[DEV EMAIL] To: ${to} | Subject: ${subject}`);
    return;
  }
  const transporter = createTransporter();
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || "GarageHub Pro <noreply@garagehubpro.com>",
    to,
    subject,
    html,
  });
};

export const sendPasswordResetEmail = async (email, firstName, resetUrl) => {
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#020617;color:#f1f5f9;padding:40px;border-radius:16px">
      <h2 style="color:#60a5fa">Reset your password</h2>
      <p>Hi ${firstName},</p>
      <p>Click the button below to set a new password. This link expires in 10 minutes.</p>
      <a href="${resetUrl}" style="display:inline-block;background:linear-gradient(135deg,#2563EB,#0EA5E9);color:white;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:bold;margin:20px 0">Reset Password</a>
      <p style="color:#475569;font-size:13px">If you didn't request this, ignore this email.</p>
    </div>`;
  await sendEmail({
    to: email,
    subject: "Reset your GarageHub Pro password",
    html,
  });
};

export const sendWelcomeEmail = async (email, firstName) => {
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#020617;color:#f1f5f9;padding:40px;border-radius:16px">
      <h2 style="color:#60a5fa">Welcome to GarageHub Pro!</h2>
      <p>Hi ${firstName}, your account is ready. Add your first vehicle and start tracking.</p>
      <a href="${process.env.FRONTEND_URL}/garage/add" style="display:inline-block;background:linear-gradient(135deg,#2563EB,#0EA5E9);color:white;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:bold;margin:20px 0">Add Your First Vehicle</a>
    </div>`;
  await sendEmail({ to: email, subject: "Welcome to GarageHub Pro!", html });
};
