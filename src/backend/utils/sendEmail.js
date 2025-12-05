import nodemailer from 'nodemailer';

// Check if email is configured
const isEmailConfigured = () => {
  return !!(
    process.env.EMAIL_USER &&
    process.env.EMAIL_PASS &&
    process.env.RECIPIENT_EMAIL
  );
};

// Create transporter only if email is configured
const getTransporter = () => {
  if (!isEmailConfigured()) {
    return null;
  }

  const emailService = process.env.EMAIL_SERVICE || 'gmail';
  
  // For Gmail, use explicit SMTP settings for better compatibility
  if (emailService.toLowerCase() === 'gmail') {
    return nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        // Do not fail on invalid certs
        rejectUnauthorized: false,
      },
    });
  }

  // For other services, use the service name
  return nodemailer.createTransport({
    service: emailService,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const buildHtml = (payload) => {
  const { name, email, phone, serviceInterest, message, submittedAt } = payload;
  return `
    <table width="100%" cellspacing="0" cellpadding="0" style="font-family: Arial, sans-serif; background:#f8f8f8; padding:24px;">
      <tr>
        <td align="center">
          <table width="600" style="background:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background:#1B4D3E;color:#ffffff;padding:24px;">
                <h2 style="margin:0;font-size:24px;">New Contact Form Submission</h2>
                <p style="margin:4px 0 0;font-size:16px;">Kepet Website</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;color:#2C3E50;">
                <p style="font-size:16px;margin-top:0;">You have received a new inquiry:</p>
                <table width="100%" cellspacing="0" cellpadding="8" style="font-size:15px;">
                  <tr>
                    <td width="35%" style="font-weight:bold;">Name</td>
                    <td>${name}</td>
                  </tr>
                  <tr>
                    <td width="35%" style="font-weight:bold;">Email</td>
                    <td>${email}</td>
                  </tr>
                  <tr>
                    <td width="35%" style="font-weight:bold;">Phone</td>
                    <td>${phone || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td width="35%" style="font-weight:bold;">Service Interest</td>
                    <td>${serviceInterest}</td>
                  </tr>
                  <tr>
                    <td width="35%" style="font-weight:bold;">Message</td>
                    <td>${message}</td>
                  </tr>
                  <tr>
                    <td width="35%" style="font-weight:bold;">Submitted At</td>
                    <td>${submittedAt.toLocaleString()}</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;
};

const sendEmail = async (payload) => {
  // Skip email if not configured
  if (!isEmailConfigured()) {
    console.warn('⚠️  Email not configured. Skipping email notification.');
    console.warn('   To enable emails, set EMAIL_USER, EMAIL_PASS, and RECIPIENT_EMAIL in .env');
    return { success: false, skipped: true };
  }

  // Log email configuration (without showing password)
  console.log('📧 Attempting to send email...');
  console.log(`   From: ${process.env.EMAIL_USER}`);
  console.log(`   To: ${process.env.RECIPIENT_EMAIL}`);
  console.log(`   Service: ${process.env.EMAIL_SERVICE || 'gmail'}`);

  try {
    const transporter = getTransporter();
    if (!transporter) {
      return { success: false, skipped: true };
    }

    // Verify transporter connection
    await transporter.verify();
    console.log('✅ SMTP server connection verified');

    const mailOptions = {
      from: `Kepet Website <${process.env.EMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL,
      subject: 'New Contact Form Submission - Kepet Website',
      html: buildHtml(payload),
      // Add text version as fallback
      text: `
New Contact Form Submission - Kepet Website

You have received a new inquiry:

Name: ${payload.name}
Email: ${payload.email}
Phone: ${payload.phone || 'Not provided'}
Service Interest: ${payload.serviceInterest}
Message: ${payload.message}
Submitted At: ${payload.submittedAt.toLocaleString()}
      `.trim(),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email notification sent successfully');
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:');
    console.error(`   Error: ${error.message}`);
    console.error(`   Code: ${error.code || 'N/A'}`);
    console.error(`   Command: ${error.command || 'N/A'}`);
    
    // Provide helpful error messages
    if (error.code === 'EAUTH') {
      console.error('   ⚠️  Authentication failed. Please check:');
      console.error('      - EMAIL_USER is correct');
      console.error('      - EMAIL_PASS is the App Password (not your regular password)');
      console.error('      - 2-Step Verification is enabled on your Google account');
      console.error('      - App Password was created correctly');
    } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
      console.error('   ⚠️  Connection failed. Please check your internet connection.');
    } else {
      console.error('   Full error:', error);
    }
    
    // Don't throw - allow form submission to succeed even if email fails
    return { success: false, error: error.message, code: error.code };
  }
};

export default sendEmail;

