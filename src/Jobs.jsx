import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import "./styles/Job.css";
import { getJobStatus } from "./api/protobladeAPI";
import {
  IoAlertCircleOutline,
  IoCloseCircleOutline,
  IoSearch,
} from "react-icons/io5";
import { FiInbox } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { IoMdClock, IoMdClose } from "react-icons/io";

const statuses = {
  queued: { className: "status_queued" },
  running: { className: "status_running" },
  succeeded: { className: "status_succeeded" },
  failed: { className: "status_failed" },
  not_found: { className: "status_failed" },
};

const STATUSES_TO_POLL = ["queued", "running"];

const STATUSES_NOT_CLICKABLE = ["failed", "not_found", "queued", "running"];

const STATUSES_FAILED = ["failed", "not_found"];

export default function Jobs() {
  const [userJobs, setUserJobs] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showSpinner, setShowSpinner] = useState(false);

  const [inputText, setInputText] = useState("");

  const navigate = useNavigate();

  const onChangeFilter = (e) => {
    setInputText(e.target.value);
    console.log(e.target.value);
  };

  const filteredJobs =
    inputText.trim() === ""
      ? userJobs
      : Object.fromEntries(
          Object.entries(userJobs).filter(([name, item]) => {
            const searchText = inputText.toLowerCase();

            return (
              name.toLowerCase().includes(searchText) ||
              item.job_id?.toLowerCase().includes(searchText) ||
              item.status?.toLowerCase().includes(searchText)
            );
          }),
        );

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
            } catch {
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
        setError("Could not load your jobs. Please try again.");
        console.log(error);
      } finally {
        setLoading(false);
        clearTimeout(spinnerTimer);
        setShowSpinner(false);
      }
    }
    loadJobs();
  }, []);

  useEffect(() => {
    const jobsToPoll = Object.entries(userJobs).filter(([, item]) => {
      return STATUSES_TO_POLL.includes(item.status);
    });

    if (jobsToPoll.length === 0) return;

    const intervalId = setInterval(async () => {
      const updatedJobs = await Promise.all(
        jobsToPoll.map(async ([designKey, item]) => {
          try {
            const updatedJobStatus = await getJobStatus({ jobId: item.job_id });

            return [designKey, updatedJobStatus];
          } catch {
            return [
              designKey,
              {
                job_id: item.job_id,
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

  const formatDate = (dateString, status) => {
    if (!dateString && STATUSES_FAILED.includes(status)) return "N/A";

    if (!dateString) return "Not started";

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(dateString));
  };

  function removeJob(name) {
    const savedJobs =
      JSON.parse(localStorage.getItem("protoblade-saved-job")) ?? {};

    delete savedJobs[name];

    localStorage.setItem("protoblade-saved-job", JSON.stringify(savedJobs));

    setUserJobs((prevJobs) => {
      const updatedJobs = { ...prevJobs };
      delete updatedJobs[name];
      return updatedJobs;
    });
  }

  const clickedJob = (job) => {
    if (STATUSES_NOT_CLICKABLE.includes(job.status)) {
      return;
    }
    navigate(`/jobs/${job.job_id}`);
  };

  return (
    <main>
      <NavigationBar />
      <div className="jobs">
        <div className="job_top">
          {error && (
            <div className="jobs_error">
              <IoAlertCircleOutline />
              <p>{error}</p>
            </div>
          )}
          <div>
            <h2 className="jobs_title">Jobs</h2>
            <p className="jobs_description">
              All designs that have been submitted for jobs
            </p>
          </div>
          <div className="job_search">
            <IoSearch />
            <input
              type="text"
              placeholder="Search..."
              value={inputText}
              onChange={onChangeFilter}
            />
          </div>
        </div>
        <div className="job_items">
          <div className="jobs_heading">
            <span>Status</span>
            <span>Design Name</span>
            <span>Job ID</span>
            <span>Data Submitted</span>
            <span>Progress</span>
          </div>
          {loading ? (
            showSpinner ? (
              <div className="loading_section">
                <div className="loading_spinner" />
              </div>
            ) : (
              <div className="loading_section" />
            )
          ) : Object.keys(filteredJobs).length === 0 && inputText === "" ? (
            <div className="jobs_empty_state">
              <div className="jobs_empty_icon">
                <FiInbox />
              </div>
              <h2>No Jobs Yet</h2>
              <p>When you submit a design, the job status will appear here.</p>
              <a href="/design">Create your design</a>
            </div>
          ) : Object.keys(filteredJobs).length === 0 && inputText !== "" ? (
            <div className="jobs_empty_state">
              <div className="jobs_empty_icon">
                <FiInbox />
              </div>
              <h2>No Matching Jobs</h2>
              <p>No jobs match your current search. Try changing the filter.</p>
            </div>
          ) : (
            Object.entries(filteredJobs).map(([name, item]) => {
              const status = item.status?.toLowerCase();
              const progressPct = item.progress_pct;
              const hasProgress =
                progressPct !== null && progressPct !== undefined;

              return (
                <div
                  className={`job_item ${STATUSES_NOT_CLICKABLE.includes(item.status) ? "job_item_unclickable" : ""}`}
                  key={item.job_id}
                  onClick={() => clickedJob(item)}
                >
                  <span
                    className={`status_badge ${statuses[item.status].className}`}
                  >
                    {status === "not_found" ? "Error" : status}
                  </span>
                  <div>
                    <p className="job_name">{name}</p>
                  </div>

                  <div>
                    <span className="job_id">{item.job_id}</span>
                  </div>
                  <div className="job_date">
                    <span>{formatDate(item.started_at, item.status)}</span>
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
                  <button
                    className="remove_job_icon"
                    onClick={(event) => {
                      event.stopPropagation();
                      removeJob(name);
                    }}
                  >
                    <IoMdClose />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}
