/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      nav("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-xl bg-white shadow-lg p-8 space-y-6"
      >
        <div className="flex flex-col items-center">
          <UserPlus className="text-blue-600 w-10 h-10 mb-2" />
          <h2 className="text-2xl font-semibold text-gray-800">Create Account</h2>
          <p className="text-sm text-gray-500">Join your personal DigiLocker</p>
        </div>

        {error && (
          <p className="text-red-500 bg-red-50 p-2 rounded text-sm text-center">
            {error}
          </p>
        )}

        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="First name"
              className="w-1/2 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              required
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-1/2 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
