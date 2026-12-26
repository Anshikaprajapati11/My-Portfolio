const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

require("dotenv").config();

const Message = require("./models/Message");

const app = express();

// ==============================
// Middleware
// ==============================

app.use(cors());
app.use(express.json());

// ==============================
// Test Route
// ==============================

app.get("/", (req, res) => {
  res.send("Portfolio Backend is running 🚀");
});

// ==============================
// Gmail Configuration
// ==============================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ==============================
// Contact Form API
// ==============================

app.post("/api/contact", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      message,
      permission,
    } = req.body;

    // Check required fields
    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // ==============================
    // Save message to MongoDB
    // ==============================

    const newMessage = new Message({
      firstName,
      lastName,
      email,
      message,
      permission,
    });

    await newMessage.save();

    // ==============================
    // Send Email Notification
    // ==============================

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,

      subject: `New Portfolio Message from ${firstName} ${lastName}`,

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          
          <h2 style="color: #9333ea;">
            💜 New Portfolio Contact Message
          </h2>

          <hr />

          <p>
            <strong>Name:</strong>
            ${firstName} ${lastName}
          </p>

          <p>
            <strong>Email:</strong>
            ${email}
          </p>

          <p>
            <strong>Permission to contact:</strong>
            ${permission ? "Yes" : "No"}
          </p>

          <h3>Message:</h3>

          <div
            style="
              background: #f5f3ff;
              padding: 15px;
              border-radius: 8px;
              color: #333;
            "
          >
            ${message}
          </div>

          <br />

          <p style="color: #777;">
            This message was sent through your portfolio contact form.
          </p>

        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    // ==============================
    // Success Response
    // ==============================

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully! 💜",
    });

  } catch (error) {
    console.error("Contact Form Error ❌");
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
});

// ==============================
// MongoDB Connection
// ==============================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully ✅");

    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `Server running on http://localhost:${process.env.PORT || 5000}`
      );
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed ❌");
    console.error(error.message);
  });