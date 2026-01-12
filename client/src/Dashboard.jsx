import { useState } from "react";
import ApplyForm from "./ApplyForm";

const Dashboard = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  // dummy jobs
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Corp",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Code Labs",
    },
  ];

  return (
    <div className="dashboard">
      <h2>Job Portal</h2>

      {!selectedJob ? (
        <div className="job-list">
          {jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <button onClick={() => setSelectedJob(job)}>
                Apply
              </button>
            </div>
          ))}
        </div>
      ) : (
        <ApplyForm job={selectedJob} goBack={() => setSelectedJob(null)} />
      )}
    </div>
  );
};

export default Dashboard;
