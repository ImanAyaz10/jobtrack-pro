import { useState } from "react";
import { useJob } from "../context/JobContext";
import "./AddJob.css";

function AddJob() {
  const { addJob } = useJob();

  const [job, setJob] = useState({
    company: "",
    title: "",
    status: "Applied",
    date: "",
    notes: ""
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(job);
    setJob({
      company: "",
      title: "",
      status: "Applied",
      date: "",
      notes: ""
    });
  };

  return (
    <div className="addjob-container">
      <h2>Add New Job</h2>

      <form className="addjob-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={job.company}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={job.title}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={job.status}
          onChange={handleChange}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <input
          type="date"
          name="date"
          value={job.date}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Notes..."
          value={job.notes}
          onChange={handleChange}
        />

        <button type="submit">Save Job</button>
      </form>
    </div>
  );
}

export default AddJob;