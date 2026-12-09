const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

// Initialize Nodemailer with Gmail
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Middleware
app.use(cors({
    origin: '*', // Allow all origins for debugging
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(express.json());

// Root endpoint for basic connectivity check
app.get('/', (req, res) => {
    console.log('Root endpoint hit');
    res.status(200).send('Backend is running!');
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    console.log('Health check endpoint hit');
    res.status(200).json({
        status: 'ok',
        message: 'Backend is running',
        timestamp: new Date().toISOString()
    });
});

// Email sending endpoint
app.post('/api/send-email', async (req, res) => {
    const {
        name, email, countryCode, phone, subject, areaOfInterest,
        companyName, role, yearStarted, interestedArea,
        yearsOfExperience, previousCompany, college, degreeYear, portfolio, message
    } = req.body;

    console.log('Received form data:', JSON.stringify(req.body, null, 2));

    // Verify credentials are configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.error('Email credentials not configured!');
        return res.status(500).json({
            message: 'Email service credentials not configured. Please check server environment variables (.env).'
        });
    }

    // FIRE-AND-FORGET: Respond immediately to the frontend
    res.status(200).json({
        message: 'Email sending initiated successfully',
        info: { messageId: 'queued-for-delivery' }
    });

    // Process email in the background
    setImmediate(async () => {
        // Construct email body based on subject
        let details = '';
        if (subject === 'Start a Project') {
            details += `Area of Interest: ${areaOfInterest}\n`;
        } else if (subject === 'Partnership') {
            details += `Company: ${companyName}\n`;
            details += `Role: ${role}\n`;
            details += `Year Started: ${yearStarted}\n`;
        } else if (subject === 'Careers') {
            details += `Interested Area: ${interestedArea}\n`;
            details += `Experience: ${yearsOfExperience}\n`;
            if (previousCompany) details += `Previous Company: ${previousCompany}\n`;
        } else if (subject === 'College Internship' && (!message || !message.includes('[College Internship Lead]'))) {
            if (interestedArea) details += `Track: ${interestedArea}\n`;
            if (college) details += `College: ${college}\n`;
            if (degreeYear) details += `Degree & Year: ${degreeYear}\n`;
            if (portfolio) details += `Portfolio / GitHub: ${portfolio}\n`;
        }

        // Email content
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to yourself
            replyTo: email,
            subject: `Innoaivators Contact: ${subject || 'General Inquiry'}`,
            text: `
Name: ${name}
Email: ${email}
Phone: ${countryCode} ${phone}
Subject: ${subject || 'General Inquiry'}

${details}

Message:
${message}
        `,
        };

        const logFile = path.join(__dirname, 'email.log');
        const log = (msg) => {
            const timestamp = new Date().toISOString();
            fs.appendFile(logFile, `[${timestamp}] ${msg}\n`, (err) => {
                if (err) console.error('Error writing to log file:', err);
            });
        };

        try {
            console.log('Attempting to send email via Nodemailer in background...');
            const info = await transporter.sendMail(mailOptions);
            console.log('Email sent successfully:', info.messageId);
            log(`SUCCESS: Email sent from ${email} (Message ID: ${info.messageId})`);
        } catch (error) {
            console.error('Error sending email (Nodemailer Exception):', error);
            log(`ERROR: Failed to send from ${email}. Exception: ${error.message}`);
        }
    });
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
