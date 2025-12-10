import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = express.Router();
const SECRET = "futureme_secret_key";

// Signup
router.post("/signup", (req, res) => {
  const { email, password } = req.body;
  const hash = bcrypt.hashSync(password, 8);

  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hash],
    (err, result) => {
      if (err) return res.status(500).json({ error: "User already exists" });
      
      //  return userId also
      res.json({ 
        message: "Signup successful",
        userId: result.insertId
      });
    }
  );
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log(" Login email received:", email);
  console.log(" Login password received:", password);

  db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
    
     console.log(" DB Query Error:", err);
    console.log(" DB Query Result:", result);

    if (err || result.length === 0)
      return res.status(400).json({ " });

    const user = result[0];
    const valid = bcrypt.compareSync(password, user.password);
    console.log("➡️ Paserror: "Invalid usersword match:", valid);
    if (!valid)
      return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "1d" });

    // ⭐ return userId here
    res.json({ 
      token,
      userId: user.id
    });
  });
});

export default router;

