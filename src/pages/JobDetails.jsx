import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, deleteJob } = useContext(JobContext);

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
      <p style={{ fontSize: "48px" }}>🔍</p>
      <p>Job not found.</p>
    </div>
  );

  return (
    <div className="card" style={{ flexDirection: "column", alignItems: "flex-start", gap: "12px", maxWidth: 600, margin: "40px auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>{job.company}</h2>
        <span className={`status ${job.status.toLowerCase()}`}>{job.status}</span>
      </div>

      <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--text)" }}>{job.title}</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
        {job.date && (
          <p><span style={{ color: "var(--text-muted)", fontSize: "13px" }}>📅 Applied:</span> {job.date}</p>
        )}
        {job.notes && (
          <p><span style={{ color: "var(--text-muted)", fontSize: "13px" }}>📝 Notes:</span> {job.notes}</p>
        )}
      </div>

      <button
        className="delete"
        onClick={() => {
          deleteJob(job.id);
          navigate("/");
        }}
      >
        🗑 Delete Application
      </button>
    </div>
  );
}

export default JobDetails;