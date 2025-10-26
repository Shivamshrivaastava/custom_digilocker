import express from 'express';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';
import User from '../models/user.js';
import { issueToken } from '../middleware/auth.js';
import { sendEmail } from '../utils/sendEmail.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'Email already registered' });

        user = new User({ email, firstName, lastName });
        if (password) await user.setPassword(password);
        await user.save();
        issueToken(res, user);
        res.json({ message: 'Registered', user: { email, firstName, lastName } });
    } catch (e) {
        res.status(500).json({ message: 'Register failed' });
    }
});

// Login with email + password
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    issueToken(res, user);
    res.json({ message: 'Logged in', user: { email: user.email, firstName: user.firstName, lastName: user.lastName } });
});

// Request OTP (6 digits)
router.post('/request-otp', async (req, res) => {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
        // Create lightweight account to allow OTP-first flow
        user = new User({ email });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otpHash = await bcrypt.hash(otp, 10);
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    const html = `
    <p>Your login OTP is <b>${otp}</b>. It expires in 10 minutes.</p>
    <p>If you didn't request this, ignore this email.</p>
  `;
    await sendEmail({ to: email, subject: 'Your OTP Code', html });

    res.json({ message: 'OTP sent to email' });
});

// Verify OTP (issue token; if no names yet, frontend should route to SetName)
router.post('/verify-otp', async (req, res) => {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.otpHash || !user.otpExpiresAt) return res.status(400).json({ message: 'Invalid OTP flow' });
    if (new Date() > user.otpExpiresAt) return res.status(400).json({ message: 'OTP expired' });

    const ok = await bcrypt.compare(otp, user.otpHash);
    if (!ok) return res.status(400).json({ message: 'Incorrect OTP' });

    // Clear OTP
    user.otpHash = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    issueToken(res, user);
    res.json({
        message: 'OTP verified',
        needsProfile: !(user.firstName && user.lastName),
        user: { email: user.email, firstName: user.firstName, lastName: user.lastName }
    });
});

// Set first/last name (after OTP login if missing)
router.post('/set-name', async (req, res) => {
    const { userId } = req;
    res.status(500).json({ message: 'Use /me to get authenticated then PATCH /set-name behind auth middleware' });
});
// --- Forgot Password (send reset link) ---
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        console.log('📨 Forgot password request for:', email);

        const user = await User.findOne({ email });
        if (!user) {
            console.log('❌ No user found for that email');
            return res.json({ message: 'If account exists, email sent' });
        }

        const token = nanoid(40);
        user.resetToken = token;
        user.resetExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
        await user.save();

        const link = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
        const html = `
      <h3>Password Reset Request</h3>
      <p>We received a request to reset your password for your Digilocker account.</p>
      <p>Click the link below to reset your password:</p>
      <p><a href="${link}" style="background:#2563eb;color:white;padding:8px 14px;text-decoration:none;border-radius:6px;">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn’t request this, please ignore this email.</p>
    `;

        await sendEmail({ to: email, subject: 'Reset your Digilocker password', html });
        console.log('✅ Reset email sent successfully to:', email);

        res.json({ message: 'If account exists, email sent' });
    } catch (err) {
        console.error('❌ Forgot password error:', err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
});


// --- Reset Password (verify token and set new password) ---
router.post('/reset-password', async (req, res) => {
    try {
        const { token, newPassword } = req.body;
        console.log('🔐 Reset password token:', token);

        const user = await User.findOne({
            resetToken: token,
            resetExpiresAt: { $gt: new Date() }
        });

        if (!user) {
            console.log('❌ Invalid or expired token');
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        await user.setPassword(newPassword);
        user.resetToken = undefined;
        user.resetExpiresAt = undefined;
        await user.save();

        console.log('✅ Password reset successful for:', user.email);
        res.json({ message: 'Password reset successful' });
    } catch (err) {
        console.error('❌ Reset password error:', err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
});


export default router;
