import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, deleteJob } = useContext(JobContext);

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) return <p>Job not found</p>;

  return (
    <div className="card">
      <h2>{job.company}</h2>
      <p>{job.title}</p>
      <p>Status: {job.status}</p>
      <p>Date: {job.date}</p>
      <p>{job.notes}</p>

      <button
        className="delete"
        onClick={() => {
          deleteJob(job.id);
          navigate("/");
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default JobDetails;