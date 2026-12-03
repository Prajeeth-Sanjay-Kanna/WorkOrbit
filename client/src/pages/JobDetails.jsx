import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../services/api";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/jobs/${id}`)
      .then(res => setJob(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><p>Loading job...</p></div>;
  if (!job) return <div className="container"><p>Job not found.</p></div>;

  return (
    <div className="container job-details">
      <h2>{job.title}</h2>
      <p className="muted">{job.company} • {job.location}</p>
      <p><strong>Category:</strong> {job.category}</p>
      <p><strong>Level:</strong> {job.level}</p>
      <p className="desc" style={{ marginTop: 10 }}>{job.description}</p>

      {job.postedBy && (
        <p className="muted small" style={{ marginTop: 16 }}>
          Posted by: {job.postedBy.name}
        </p>
      )}
    </div>
  );
}

