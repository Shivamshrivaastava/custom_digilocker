import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    email: { type: String, unique: true, index: true, required: true },
    passwordHash: { type: String },
    firstName: { type: String },
    lastName: { type: String },
    otpHash: { type: String },
    otpExpiresAt: { type: Date },
    resetToken: { type: String },
    resetExpiresAt: { type: Date }
}, { timestamps: true });

userSchema.methods.setPassword = async function (password) {
    this.passwordHash = await bcrypt.hash(password, 8);
};

userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.passwordHash || '');
};
const User = mongoose.model('User', userSchema);

export default User;