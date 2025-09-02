import React, { useState } from "react";
import { login } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (ev?: React.FormEvent) => {
    ev?.preventDefault();
    const ok = await login(user, pass);
    if (ok) nav("/admin");
    else setErr("Invalid credentials");
  };

  return (
    <div style={{ maxWidth: 520 }}>
      <h2>Admin Login</h2>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input value={user} onChange={e=>setUser(e.target.value)} placeholder="Username" />
        <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" type="password" />
        <button type="submit">Login</button>
        {err && <div style={{ color: "red" }}>{err}</div>}
      </form>
      <p style={{ marginTop: 12 }}>Default username: <b>admin</b> and password: <b>admin123</b> (change once logged in).</p>
    </div>
  );
}
