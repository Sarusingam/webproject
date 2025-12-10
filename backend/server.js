import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authRoutes from "./routes/auth.js";
import letterRoutes, { sendScheduledEmails } from "./routes/letters.js";
import cron from "node-cron";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/letters", letterRoutes);

// Run daily at midnight
cron.schedule("0 0 * * *", sendScheduledEmails);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
