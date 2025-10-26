import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { api } from "../api/axios";

export default function ResetPassword() {
  const [sp] = useSearchParams();
  const token = sp.get("token") || "";
  const [pw, setPw] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/reset-password", { token, newPassword: pw });
    alert("Password updated. Please login.");
    nav("/login");
  };

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
      <h3>Reset Password</h3>
      <input
        type="password"
        placeholder="New password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
      />
      <button disabled={!pw}>Update</button>
    </form>
  );
}
