import { useContext, useState } from "react";
import { JobContext } from "../context/JobContext";
import { Link } from "react-router-dom";

function Dashboard() {
  const { jobs } = useContext(JobContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // 📊 Stats
  const total = jobs.length;
  const applied = jobs.filter(j => j.status === "Applied").length;
  const interview = jobs.filter(j => j.status === "Interviewing").length;
  const offer = jobs.filter(j => j.status === "Offer").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;

  // 🔍 Filter logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  // 📤 Export JSON
  const exportData = () => {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jobs-data.json";
    a.click();
  };

  return (
    <div>
      <h2>All Applications</h2>

      {/* 📊 Stats Section */}
      <div className="stats">
        <div className="stat-card">Total: {total}</div>
        <div className="stat-card">Applied: {applied}</div>
        <div className="stat-card">Interview: {interview}</div>
        <div className="stat-card">Offer: {offer}</div>
        <div className="stat-card">Rejected: {rejected}</div>
      </div>

      {/* 🔍 Search + Filter */}
      <div className="filters">
        <input
          placeholder="Search company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interviewing</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button className="export-btn" onClick={exportData}>
          Export JSON
        </button>
      </div>

      {/* Jobs List */}
      {filteredJobs.length === 0 && <p>No jobs found.</p>}

      {filteredJobs.map((job) => (
        <div className="card" key={job.id}>
          <Link to={`/job/${job.id}`}>
            <h3>{job.company}</h3>
          </Link>

          <p>{job.title}</p>

          <span className={`status ${job.status.toLowerCase()}`}>
            {job.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;