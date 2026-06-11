/* ============================================================
   controllers/contactController.js
   1. Save submission to MongoDB
   2. Send email notification via Nodemailer (uncomment when ready)
   ============================================================ */

const Contact    = require("../models/Contact");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* ── POST /api/contact ──────────────────────────────────────
   Save inquiry + send notification email
──────────────────────────────────────────────────────────── */
const submitContact = async (req, res) => {
  const { name, email, phone, material, message } = req.body;
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  try {
    /* 1. Save to MongoDB */
    const submission = await Contact.create({
      name,
      email,
      phone:     phone    || null,
      material:  material || null,
      message,
      ipAddress: ip,
    });

    /* 2. Send email notification — uncomment when Gmail App Password is ready
    await transporter.sendMail({
      from:    `"SteelCore Website" <${process.env.SMTP_USER}>`,
      to:      process.env.MAIL_TO,
      subject: `📩 New Inquiry from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif; max-width:600px;">
          <h2 style="color:#c2410c; border-bottom:2px solid #c2410c; padding-bottom:8px;">
            New Contact Form Submission
          </h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr>
              <td style="padding:8px; font-weight:bold; color:#555; width:130px;">ID</td>
              <td style="padding:8px;">${submission._id}</td>
            </tr>
            <tr style="background:#f9f9f9;">
              <td style="padding:8px; font-weight:bold; color:#555;">Name</td>
              <td style="padding:8px;">${name}</td>
            </tr>
            <tr>
              <td style="padding:8px; font-weight:bold; color:#555;">Email</td>
              <td style="padding:8px;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr style="background:#f9f9f9;">
              <td style="padding:8px; font-weight:bold; color:#555;">Phone</td>
              <td style="padding:8px;">${phone || "—"}</td>
            </tr>
            <tr>
              <td style="padding:8px; font-weight:bold; color:#555;">Material</td>
              <td style="padding:8px;">${material || "—"}</td>
            </tr>
            <tr style="background:#f9f9f9;">
              <td style="padding:8px; font-weight:bold; color:#555; vertical-align:top;">Message</td>
              <td style="padding:8px;">${message}</td>
            </tr>
          </table>
          <p style="color:#999; font-size:12px; margin-top:20px;">
            Received: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
          </p>
        </div>
      `,
    });
    */

    return res.status(201).json({
      success: true,
      message: "Your message has been received! We'll get back to you within 24 hours.",
      id: submission._id,
    });

  } catch (error) {
    console.error("submitContact error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again or contact us directly.",
    });
  }
};

/* ── GET /api/contact ───────────────────────────────────────
   Returns all submissions (for admin use)
──────────────────────────────────────────────────────────── */
const getSubmissions = async (req, res) => {
  try {
    const submissions = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: submissions });
  } catch (error) {
    console.error("getSubmissions error:", error);
    return res.status(500).json({ success: false, message: "Database error." });
  }
};

module.exports = { submitContact, getSubmissions };