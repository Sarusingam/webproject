import express from "express";
import multer from "multer";
import db from "../db.js";
import nodemailer from "nodemailer";

const router = express.Router();

// File upload
const upload = multer({ dest: "uploads/" });

// Send Letter
router.post("/send", upload.single("media"), (req, res) => {
  const { userId, recipientEmail, message, deliveryDate } = req.body;
  const mediaPath = req.file ? req.file.path : null;

  db.query(
    "INSERT INTO letters (user_id, recipient_email, message, delivery_date, media_path, status) VALUES (?, ?, ?, ?, ?, 'Scheduled')",
    [userId, recipientEmail, message, deliveryDate, mediaPath],
    (err) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.json({ message: "Letter scheduled successfully" });
    }
  );
});

// Get user letters
router.get("/:userId", (req, res) => {
  db.query("SELECT * FROM letters WHERE user_id=?", [req.params.userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Error fetching letters" });
    res.json(result);
  });
});

// Email scheduler (run daily)
export const sendScheduledEmails = () => {
  const today = new Date().toISOString().split("T")[0];
  db.query("SELECT * FROM letters WHERE delivery_date=? AND status='Scheduled'", [today], (err, letters) => {
    if (err) return console.error(err);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: "your-email@gmail.com", pass: "your-password" }
    });

    letters.forEach(letter => {
      const mailOptions = {
        from: "no-reply@futureme.com",
        to: letter.recipient_email,
        subject: "A Letter From Your Past Self ✉️",
        text: letter.message
      };

      transporter.sendMail(mailOptions, (error) => {
        if (!error) {
          db.query("UPDATE letters SET status='Delivered' WHERE id=?", [letter.id]);
        }
      });
    });
  });
};

export default router;
