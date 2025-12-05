import express from 'express';
import mongoose from 'mongoose';
import Contact from '../models/Contact.js';
import sendEmail from '../utils/sendEmail.js';
import { getConnectionStatus } from '../config/db.js';

const router = express.Router();

const validatePayload = ({ name, email, serviceInterest, message }) => {
  if (!name?.trim()) return 'Name is required';
  if (!email?.trim()) return 'Email is required';
  if (!serviceInterest?.trim()) return 'Service interest is required';
  if (!message?.trim()) return 'Message is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please provide a valid email';
  return null;
};

router.post('/', async (req, res) => {
  const { name, email, phone, serviceInterest, message } = req.body;
  const validationError = validatePayload({ name, email, serviceInterest, message });

  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const submissionData = {
    name: name.trim(),
    email: email.trim(),
    phone: phone?.trim() || '',
    serviceInterest,
    message,
    submittedAt: new Date(),
  };

  try {
    let submission = null;
    const dbConnected = getConnectionStatus();

    // Try to save to database if connected
    if (dbConnected && mongoose.connection.readyState === 1) {
      try {
        submission = await Contact.create(submissionData);
        console.log('✅ Contact form submission saved to database');
      } catch (dbError) {
        console.warn('⚠️  Database save failed:', dbError.message);
        console.warn('   Continuing without database save...');
      }
    } else {
      console.log('ℹ️  Skipping database save (MongoDB not connected)');
    }

    // Try to send email (non-blocking - won't fail the request if email fails)
    const emailResult = await sendEmail(submissionData);

    if (emailResult.skipped) {
      console.log('ℹ️  Email notification skipped (not configured)');
    } else if (!emailResult.success) {
      console.warn('⚠️  Email notification failed');
      console.warn(`   Error: ${emailResult.error}`);
      if (emailResult.code) {
        console.warn(`   Error Code: ${emailResult.code}`);
      }
    } else {
      console.log('✅ Email sent successfully to:', process.env.RECIPIENT_EMAIL);
    }

    // Return success even if database save failed (as long as email was attempted)
    return res.status(201).json({
      success: true,
      message: "Thank you! We'll get back to you soon.",
    });
  } catch (error) {
    console.error('❌ Contact form error:', error);
    return res.status(500).json({
      success: false,
      message:
        'We could not submit your request right now. Please try again in a moment.',
    });
  }
});

export default router;

