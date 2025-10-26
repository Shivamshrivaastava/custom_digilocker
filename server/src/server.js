import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { connectDB } from './db.js';
import authRouter from './routes/auth.js';
import lockerRouter from './routes/locker.js';
import User from './models/user.js';
import { auth, issueToken } from './middleware/auth.js';
import { nanoid } from 'nanoid';
import bcrypt from 'bcryptjs';
import { sendEmail } from './utils/sendEmail.js';

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

// Mount auth routes basic
app.use('/auth', authRouter);

// Complete remaining auth actions behind auth middleware:

// /auth/me
app.get('/auth/me', auth, async (req, res) => {
    const user = await User.findById(req.user.id).lean();
    res.json({ email: user.email, firstName: user.firstName, lastName: user.lastName });
});

// /auth/logout
app.post('/auth/logout', auth, (req, res) => {
    res.clearCookie('token', { httpOnly: true, sameSite: 'lax', secure: false });
    res.json({ message: 'Logged out' });
});

// /auth/set-name
app.patch('/auth/set-name', auth, async (req, res) => {
    const { firstName, lastName } = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, { firstName, lastName }, { new: true });
    res.json({ message: 'Name updated', user: { email: user.email, firstName, lastName } });
});

// Forgot password -> send link
app.post('/auth/forgot-password', async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.json({ message: 'If account exists, email sent' }); // do not leak
    const token = nanoid(40);
    user.resetToken = token;
    user.resetExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    const link = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
    const html = `<p>Reset your password:</p><p><a href="${link}">${link}</a></p><p>This link expires in 1 hour.</p>`;
    await sendEmail({ to: email, subject: 'Reset your password', html });
    res.json({ message: 'If account exists, email sent' });
});

// Reset password
app.post('/auth/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;
    const user = await User.findOne({ resetToken: token, resetExpiresAt: { $gt: new Date() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });
    await user.setPassword(newPassword);
    user.resetToken = undefined;
    user.resetExpiresAt = undefined;
    await user.save();
    res.json({ message: 'Password reset successful' });
});

// Digilocker (protected)
app.use('/locker', auth, lockerRouter);

const start = async () => {
    await connectDB(process.env.MONGO_URI);
    app.listen(process.env.PORT, () => {
        console.log(`Server running on :${process.env.PORT}`);
    });
};
start();
