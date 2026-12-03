import React, { useEffect, useState } from "react";
import { API } from "../services/api";

export default function ApplicantDashboard({ user }){
  const [error,setError]=useState("");
  const [apps, setApps] = useState([]);

  const fetch = async () => {
    try {
      const res = await API.get("/applications");
      const data = res.data || res;
      setApps(data.filter(a => a.applicantId === user.id));
    } catch (e) {setError(e.response?.data?.error || "Could not load applications");}
  };

  useEffect(()=> { if(user) fetch(); }, [user]);

  return (
    <div className="container">
      <h2>My Applications</h2>{error && <p className="error">{error}</p>}<div className="metrics">{["PENDING","ACCEPTED","REJECTED"].map(s=><div key={s}>{s}<strong>{apps.filter(a=>a.status===s).length}</strong></div>)}</div>
      {apps.length === 0 ? <p className="muted">No applications yet</p> : apps.map(a => (
        <div key={a.id} className="app-card">
          <h3>{a.job?.title || "Unknown job"}</h3>
          <p className="muted">{a.job?.company}</p>
          <p>Status: <strong>{a.status}</strong></p>
        </div>
      ))}
    </div>
  );
}

