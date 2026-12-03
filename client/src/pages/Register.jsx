import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../services/api";

export default function Register({ onRegister }){
  const [form, setForm] = useState({ name:"", email:"", password:"", role:"APPLICANT" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      const user = res.data || res;
      onRegister(user);
      nav("/");
    } catch (error) {
      setErr(error.response?.data?.error || "Register failed");
    }
  };

  return (
    <div className="container">
      <div className="form-panel">
        <h2>Create account</h2>
        {err && <p className="error">{err}</p>}
        <form onSubmit={submit} className="form">
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name:e.target.value})} required/>
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required/>
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required/>
          <select value={form.role} onChange={e => setForm({...form, role:e.target.value})}>
            <option value="APPLICANT">Applicant</option>
            <option value="RECRUITER">Recruiter</option>
          </select>
          <button type="submit">Create account</button>
        </form>
      </div>
    </div>
  );
}

