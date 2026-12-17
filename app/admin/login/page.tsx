"use client";
import { useState } from "react";

export default function Login() {
  const [error, setError] = useState("");
  return (
    <form className="admin" style={{ maxWidth: 420 }} onSubmit={async (e) => {
      e.preventDefault();
      const res = await fetch("/api/auth", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      if (res.ok) location.href = "/admin";
      else setError("Galat ID ya password");
    }}>
      <h1 className="section-title gold-text">Admin Login</h1>
      <div className="field"><label>ID</label><input name="user" autoComplete="username" required /></div>
      <div className="field"><label>Password</label><input name="password" type="password" autoComplete="current-password" required /></div>
      <button className="btn btn-gold">Log in</button>
      <p role="alert">{error}</p>
    </form>
  );
}
