import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import "./styles/Job.css";
import { getJobStatus } from "./api/protobladeAPI";

const statuses = {
  queued: { className: "status_queued" },
  running: { className: "status_running" },
  succeeded: { className: "status_succeeded" },
  failed: { className: "status_failed" },
};

export default function Jobs() {
  const [userJobs, setUserJobs] = useState({});

  useEffect(() => {
    async function loadJobs() {
      try {
        const userSavedJobs = JSON.parse(
          localStorage.getItem("protoblade-saved-job"),
        );

        const jobEntries = Object.entries(userSavedJobs);

        if (jobEntries.length === 0) {
          setUserJobs({});
          console.log("No user jobs to show");
          return;
        }

        const jobs = await Promise.all(
          jobEntries.map(async ([designKey, jobId]) => {
            const jobStatus = await getJobStatus({ jobId });

            return [designKey, jobStatus];
          }),
        );

        console.log("Jobs Fetched: ", Object.fromEntries(jobs));
        setUserJobs(Object.fromEntries(jobs));
      } catch (error) {
        console.log(error);
      }
    }
    loadJobs();
  }, []);

  return (
    <main>
      <NavigationBar />
      <div className="jobs">
        <h2 className="jobs_title">Jobs</h2>
        <p className="jobs_description">
          All designs that have been submitted for jobs
        </p>
        <div className="job_items">
          <div className="jobs_heading">
            <p>No. of Jobs: {Object.keys(userJobs).length}</p>
          </div>
          {Object.entries(userJobs).map(([name, item]) => (
            <div className="job_item" key={item.job_id}>
              <span
                className={`status_badge ${statuses[item.status].className}`}
              >
                {item.status}
              </span>
              <div>
                <p className="job_name">{name}</p>
              </div>
              <div className="job_meta">
                <span className="job_meta_label">Design ID</span>
                <span className="job_id">{item.design_id}</span>
              </div>

              <div className="job_meta">
                <span className="job_meta_label">Job ID</span>
                <span className="job_id">{item.job_id}</span>
              </div>
              <div className="job_progress_area">
                {item.status === "running" && item.progress_pct !== null ? (
                  <p className="job_progress">
                    {item.progress_message} ({item.progress_pct}%)
                  </p>
                ) : item.status === "failed" ? (
                  <p className="job_error">Failed</p>
                ) : item.status === "succeeded" ? (
                  <p className="job_success">Complete</p>
                ) : (
                  <p className="job_waiting">Waiting</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
