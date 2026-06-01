import nodemailer from "nodemailer";

// Only create transporter if credentials are properly configured
const createTransporter = () => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass || user.includes("your") || pass.includes("your")) {
    return null;
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
};

export const sendBookingConfirmation = async (
  to: string,
  details: {
    firstName: string;
    hotelName: string;
    checkIn: string;
    checkOut: string;
    totalCost: number;
    adults: number;
    children: number;
  }
): Promise<void> => {
  const transporter = createTransporter();
  if (!transporter) {
    console.log("📧 Email not configured — booking confirmation skipped (app still works fine)");
    return;
  }
  try {
    await transporter.sendMail({
      from: `"Bookern Hotel" <${process.env.EMAIL_USER}>`,
      to,
      subject: "✅ Booking Confirmed — Bookern",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
          <div style="background:linear-gradient(135deg,#1e3a5f,#2563eb);padding:30px;border-radius:10px 10px 0 0;text-align:center;">
            <h1 style="color:white;margin:0;">🏨 Bookern</h1>
            <p style="color:#cce0f5;">Booking Confirmed!</p>
          </div>
          <div style="background:white;padding:30px;border-radius:0 0 10px 10px;">
            <h2 style="color:#1e3a5f;">Hello, ${details.firstName}!</h2>
            <p>Your booking at <strong>${details.hotelName}</strong> is confirmed.</p>
            <div style="background:#f0f7ff;padding:20px;border-radius:8px;margin:20px 0;">
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:6px;color:#666;">Hotel:</td><td style="padding:6px;font-weight:bold;">${details.hotelName}</td></tr>
                <tr><td style="padding:6px;color:#666;">Check-In:</td><td style="padding:6px;font-weight:bold;">${details.checkIn}</td></tr>
                <tr><td style="padding:6px;color:#666;">Check-Out:</td><td style="padding:6px;font-weight:bold;">${details.checkOut}</td></tr>
                <tr><td style="padding:6px;color:#666;">Guests:</td><td style="padding:6px;font-weight:bold;">${details.adults} Adults, ${details.children} Children</td></tr>
                <tr><td style="padding:6px;color:#666;">Total:</td><td style="padding:6px;font-weight:bold;color:#2563eb;font-size:18px;">$${details.totalCost}</td></tr>
              </table>
            </div>
            <p style="color:#999;font-size:12px;">© 2025 Bookern. All rights reserved.</p>
          </div>
        </div>`,
    });
    console.log(`✅ Booking confirmation email sent to ${to}`);
  } catch (error: any) {
    console.log(`📧 Email send failed (app still works): ${error?.message || error}`);
  }
};

export const sendRegistrationEmail = async (to: string, firstName: string): Promise<void> => {
  const transporter = createTransporter();
  if (!transporter) return;
  try {
    await transporter.sendMail({
      from: `"Bookern Hotel" <${process.env.EMAIL_USER}>`,
      to,
      subject: "🎉 Welcome to Bookern!",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
          <h1 style="color:#1e3a5f;">Welcome to Bookern, ${firstName}! 🎉</h1>
          <p>Your account has been created. Start booking your perfect hotel stay!</p>
          <p style="color:#999;font-size:12px;">© 2025 Bookern</p>
        </div>`,
    });
  } catch (error: any) {
    console.log(`📧 Welcome email failed (app still works): ${error?.message || error}`);
  }
};
