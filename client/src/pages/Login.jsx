/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";

export default function Login() {
  const { loginWithPassword, requestOtp, verifyOtp } = useAuth();
  const [tab, setTab] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const nav = useNavigate();

  const doPasswordLogin = async (e) => {
    e.preventDefault();
    await loginWithPassword(email, password);
    nav("/");
  };

  const sendOtp = async () => {
    await requestOtp(email);
    setOtpSent(true);
  };

  const doVerifyOtp = async () => {
    const data = await verifyOtp(email, otp);
    if (data.needsProfile) return nav("/set-name");
    nav("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-xl bg-white shadow-lg p-8 space-y-6"
      >
        <div className="flex flex-col items-center">
          <LogIn className="text-blue-600 w-10 h-10 mb-2" />
          <h2 className="text-2xl font-semibold text-gray-800">Welcome Back</h2>
          <p className="text-sm text-gray-500">Login to your DigiLocker</p>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setTab("password")}
            className={`w-1/2 py-2 rounded-md border ${
              tab === "password"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Password Login
          </button>
          <button
            onClick={() => setTab("otp")}
            className={`w-1/2 py-2 rounded-md border ${
              tab === "otp"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            OTP Login
          </button>
        </div>

        {tab === "password" ? (
          <form onSubmit={doPasswordLogin} className="space-y-4 mt-6">
            <input
              placeholder="Email"
              className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              placeholder="Password"
              type="password"
              className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
              Login
            </button>
            <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:underline block text-center"
            >
              Forgot password?
            </Link>
          </form>
        ) : (
          <div className="space-y-4 mt-6">
            <input
              placeholder="Email"
              className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {!otpSent ? (
              <button
                onClick={sendOtp}
                disabled={!email}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                Send OTP
              </button>
            ) : (
              <>
                <input
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <button
                  onClick={doVerifyOtp}
                  disabled={otp.length !== 6}
                  className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
                >
                  Verify & Login
                </button>
              </>
            )}
          </div>
        )}

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
