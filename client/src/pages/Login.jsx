import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../services/api";

export default function Login({ onLogin }){
  const [form, setForm] = useState({ email:"", password:"" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      const user = res.data || res;
      onLogin(user);
      nav("/");
    } catch (error) {
      setErr(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="form-panel">
        <h2>Login</h2>
        {err && <p className="error">{err}</p>}
        <form onSubmit={submit} className="form">
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

