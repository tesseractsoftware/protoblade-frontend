import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import "./styles/Job.css";
import { getJobStatus } from "./api/protobladeAPI";
import {
  IoRefresh,
  IoTimeOutline,
  IoSync,
  IoCheckmarkCircle,
  IoCloseCircle,
  IoBugOutline,
  IoTerminalOutline,
  IoBriefcaseOutline,
  IoAlertCircleOutline,
} from "react-icons/io5";
import { FiInbox } from "react-icons/fi";

const statuses = {
  queued: { className: "status_queued" },
  running: { className: "status_running" },
  succeeded: { className: "status_succeeded" },
  failed: { className: "status_failed" },
  not_found: { className: "status_failed" },
};

const STATUSES_TO_POLL = ["queued", "running"];

export default function Jobs() {
  const [userJobs, setUserJobs] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showSpinner, setShowSpinner] = useState(false);

  useEffect(() => {
    async function loadJobs() {
      const spinnerTimer = setTimeout(() => setShowSpinner(true), 300);
      try {
        const userSavedJobs =
          JSON.parse(localStorage.getItem("protoblade-saved-job")) ?? {};

        const jobEntries = Object.entries(userSavedJobs);

        if (jobEntries.length === 0) {
          setUserJobs({});
          return;
        }

        const jobs = await Promise.all(
          jobEntries.map(async ([designKey, jobId]) => {
            try {
              const jobStatus = await getJobStatus({ jobId });

              return [designKey, jobStatus];
            } catch (error) {
              return [
                designKey,
                {
                  job_id: jobId,
                  design_id: null,
                  status: "not_found",
                  progress_message: null,
                  progress_pct: null,
                  error:
                    "This job could not be found. It may have expired or been deleted.",
                },
              ];
            }
          }),
        );

        console.log("Jobs Fetched: ", Object.fromEntries(jobs));
        setUserJobs(Object.fromEntries(jobs));
      } catch (error) {
        console.log(errors);
      } finally {
        setLoading(false);
        clearTimeout(spinnerTimer);
        setShowSpinner(false);
      }
    }
    loadJobs();
  }, []);

  useEffect(() => {
    const jobsToPoll = Object.entries(userJobs).filter(([key, item]) => {
      return STATUSES_TO_POLL.includes(item.status);
    });

    if (jobsToPoll.length === 0) return;

    const intervalId = setInterval(async () => {
      console.log("Tick");

      const updatedJobs = await Promise.all(
        jobsToPoll.map(async ([designKey, item]) => {
          try {
            const updatedJobStatus = await getJobStatus({ jobId: item.job_id });

            return [designKey, updatedJobStatus];
          } catch (error) {
            return [
              designKey,
              {
                job_id: item.job_Id,
                design_id: null,
                status: "not_found",
                progress_message: null,
                progress_pct: null,
                error:
                  "This job could not be found. It may have expired or been deleted.",
              },
            ];
          }
        }),
      );

      setUserJobs((prevUserJobs) => ({
        ...prevUserJobs,
        ...Object.fromEntries(updatedJobs),
      }));

      console.log(userJobs);

      const stillHasJobsToPoll = Object.values(userJobs).some((jobs) =>
        STATUSES_TO_POLL.includes(jobs.status),
      );

      if (!stillHasJobsToPoll) {
        clearInterval(intervalId);
      }
    }, 1000);
    return () => clearInterval(intervalId);
  }, [userJobs]);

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
            <span>Status</span>
            <span>Design Name</span>
            <span>Job ID</span>
            <span>Progress</span>{" "}
          </div>
          {loading ? (
            showSpinner ? (
              <div className="loading_section">
                <div className="loading_spinner" />
              </div>
            ) : (
              <div className="loading_section" />
            )
          ) : Object.keys(userJobs).length === 0 ? (
            <div className="jobs_empty_state">
              <div className="jobs_empty_icon">
                <FiInbox />
              </div>
              <h2>No Jobs Yet</h2>
              <p>When you submit a design, the job status will appear here.</p>
              <a href="/design">Create your design</a>
            </div>
          ) : (
            Object.entries(userJobs).map(([name, item]) => {
              const status = item.status?.toLowerCase();
              const progressPct = item.progress_pct;
              const hasProgress =
                progressPct !== null && progressPct !== undefined;

              return (
                <div className="job_item" key={item.job_id}>
                  <span
                    className={`status_badge ${statuses[item.status].className}`}
                  >
                    {status === "not_found" ? "Error" : status}
                  </span>
                  <div>
                    <p className="job_name">{name}</p>
                  </div>

                  <div className="job_meta">
                    <span className="job_id">{item.job_id}</span>
                  </div>
                  <div className="job_progress_area">
                    {status === "running" ? (
                      <p className="job_progress">
                        {"In progress"}
                        {hasProgress ? `: ${progressPct}%` : ""}
                      </p>
                    ) : status === "queued" ? (
                      <p className="job_waiting">Waiting to start</p>
                    ) : status === "failed" ? (
                      <p className="job_error">{item.error || "Failed"}</p>
                    ) : status === "not_found" ? (
                      <p className="job_error">
                        {item.error || "This job could not be found."}
                      </p>
                    ) : status === "succeeded" ? (
                      <p className="job_success">Complete</p>
                    ) : (
                      <p className="job_waiting">Waiting</p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}
