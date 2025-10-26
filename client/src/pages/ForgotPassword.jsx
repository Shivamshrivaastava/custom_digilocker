import { useState } from "react";
import { api } from "../api/axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/forgot-password", { email });
    alert("If the email exists, a reset link was sent.");
  };
  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
      <h3>Forgot Password</h3>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button>Send reset link</button>
    </form>
  );
}
