import React, { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs/all")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h2>Available Jobs</h2>
      {jobs.map(job => (
        <div key={job._id}>
          <h3>{job.companyName}</h3>
          <p>{job.role}</p>
          <p>{job.package}</p>
        </div>
      ))}
    </div>
  );
}

export default Jobs;