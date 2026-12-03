import React from "react";

export default function JobCard({ job, onApply, showApply = false }){
  return (
    <article className="job-card">
      <div className="job-card-left">
        <h3>{job.title}</h3>
        <p className="muted">{job.company} • {job.location}</p>
        <p className="muted small">{job.category} • {job.level}</p>
        <p className="desc">{job.description}</p>
      </div>
      <div className="job-card-right">
        <a className="btn-sm" href={`/jobs/${job.id}`}>View</a>
        {showApply && <button className="apply-btn" onClick={() => onApply(job.id)}>Apply Now</button>}
      </div>
    </article>
  );
}
