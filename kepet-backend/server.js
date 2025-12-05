import express from "express";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  contact: String,
  address: String,
  reason: String,
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model("Contact", ContactSchema);

// Route to handle form data
app.post("/api/contact", async (req, res) => {
  try {
    const contactData = await Contact.create(req.body);

    // Send you an email notification
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `New Contact Request from ${req.body.name}`,
      text: `
Name: ${req.body.name}
Email: ${req.body.email}
Phone: ${req.body.contact}
Address: ${req.body.address}
Reason: ${req.body.reason}
      `,
    });

    res.status(201).json({ message: "Saved and emailed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save contact" });
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
