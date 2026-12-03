import React, { useEffect, useState } from "react";
import { API } from "../services/api";


export default function RecruiterDashboard({ user }){
  const [error,setError] = useState("");
  const [form, setForm] = useState({ title:"", company:"", category:"", location:"", level:"", description:"" });
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);

  const fetchJobs = async () => {
    const r = await API.get("/jobs/mine");
    const data = r.data || r;
    setJobs(data.filter(j => j.postedById === user.id));
  };

  const fetchApps = async () => {
    const r = await API.get("/applications");
    const data = r.data || r;
    setApps(data.filter(a => a.job?.postedById === user.id));
  };

  useEffect(()=> { if(user){ fetchJobs().catch(e=>setError(e.response?.data?.error || "Could not load jobs")); fetchApps().catch(e=>setError(e.response?.data?.error || "Could not load applications")); } }, [user]);

  const postJob = async (e) => {
    e.preventDefault();
    try {
      await API.post("/jobs", { ...form, postedById: user.id });
      setForm({ title:"", company:"", category:"", location:"", level:"", description:"" });
      fetchJobs();
      alert("Job posted");
    } catch(e) { setError(e.response?.data?.error || "Could not post job"); }
  };

  const changeStatus = async (id, status) => {
    try {
      await API.patch(`/applications/${id}`, { status });
      fetchApps();
    } catch(e) { setError(e.response?.data?.error || "Could not update status"); }
  };

  return (
    <div className="container">
      <h2>Recruiter workspace</h2>{error && <p className="error">{error}</p>}<div className="metrics"><div>Jobs <strong>{jobs.length}</strong></div><div>Applications <strong>{apps.length}</strong></div><div>Pending <strong>{apps.filter(a=>a.status==="PENDING").length}</strong></div></div><h2>Post a job</h2>
      <form className="form" onSubmit={postJob} style={{ maxWidth: 700 }}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/>
        <input placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>
        <input placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/>
        <input placeholder="Level" value={form.level} onChange={e=>setForm({...form,level:e.target.value})}/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <button type="submit">Post Job</button>
      </form>

      <h2 style={{ marginTop: 24 }}>Your Jobs</h2>
      {jobs.length === 0 ? <p className="muted">No jobs posted yet</p> : jobs.map(j => (
        <div key={j.id} className="job-card small">
          <h3>{j.title}</h3>
          <p className="muted">{j.company} • {j.location}</p><button onClick={async()=>{try{await API.patch(`/jobs/${j.id}`,{isActive:!j.isActive});await fetchJobs();}catch(e){setError(e.response?.data?.error || "Update failed");}}}>{j.isActive?"Close listing":"Reopen listing"}</button>
        </div>
      ))}

      <h2 style={{ marginTop: 24 }}>Applications</h2>
      {apps.length === 0 ? <p className="muted">No applications yet</p> : apps.map(a => (
        <div key={a.id} className="app-card">
          <p><strong>{a.job?.title}</strong></p>
          <p>Applicant: {a.applicant?.name} · {a.applicant?.email}</p><p>{a.coverLetter}</p>{a.resumeUrl && /^https?:\/\//i.test(a.resumeUrl) && <a href={a.resumeUrl} target="_blank" rel="noreferrer">Resume</a>}
          <p>Status: <strong>{a.status}</strong></p>
          {a.status === "PENDING" && (
            <div style={{ marginTop: 8 }}>
              <button onClick={() => changeStatus(a.id, "ACCEPTED")} style={{ marginRight: 8}}>Accept</button>
              <button onClick={() => changeStatus(a.id, "REJECTED")}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
