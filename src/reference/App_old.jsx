import { useEffect, useMemo, useRef, useState } from "react";
import {
  createDesign,
  getDesign,
  getDesignJobs,
  getJobResult,
  getJobStatus,
  submitDesignJob,
} from "../api/designs";
import {
  clearCurrentDesign,
  getCurrentDesign,
  saveCurrentDesign,
} from "../storage/designStorage";

function App() {
  const [name, setName] = useState("my-first-design");
  const [ttlHours, setTtlHours] = useState(24);
  const [currentDesign, setCurrentDesign] = useState(null);
  const [designData, setDesignData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [jobResults, setJobResults] = useState({});
  const [latestJobId, setLatestJobId] = useState(null);
  const [monitoringEnabled, setMonitoringEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const statusByJobIdRef = useRef({});

  useEffect(() => {
    const savedDesign = getCurrentDesign();
    if (savedDesign) {
      setCurrentDesign(savedDesign);
    }
  }, []);

  const isExpired = useMemo(() => {
    if (!currentDesign?.expiresAt) {
      return false;
    }
    return new Date(currentDesign.expiresAt).getTime() < Date.now();
  }, [currentDesign]);

  const activeJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const status = (job.status || "unknown").toLowerCase();
        return status === "queued" || status === "running";
      }),
    [jobs],
  );

  const latestJob = useMemo(
    () => jobs.find((job) => (job.job_id || job.id) === latestJobId) || null,
    [jobs, latestJobId],
  );

  function upsertJob(nextJob) {
    const nextJobId = nextJob.job_id || nextJob.id;
    if (!nextJobId) {
      return;
    }

    const nextStatus = (nextJob.status || "unknown").toLowerCase();
    statusByJobIdRef.current[nextJobId] = nextStatus;

    setJobs((prevJobs) => {
      const idx = prevJobs.findIndex((job) => (job.job_id || job.id) === nextJobId);
      if (idx === -1) {
        return [nextJob, ...prevJobs];
      }
      const updated = [...prevJobs];
      updated[idx] = { ...prevJobs[idx], ...nextJob };
      return updated;
    });
  }

  function resetJobState() {
    setJobs([]);
    setJobResults({});
    setLatestJobId(null);
    setMonitoringEnabled(false);
    statusByJobIdRef.current = {};
  }

  function handleDesignExpired() {
    clearCurrentDesign();
    setCurrentDesign(null);
    setDesignData(null);
    resetJobState();
    setError("Saved design expired. Local record cleared. Create a new design.");
  }

  async function fetchAndStoreJobResult(jobId) {
    if (!jobId || jobResults[jobId]) {
      return;
    }

    const result = await getJobResult({ jobId });
    setJobResults((prev) => ({ ...prev, [jobId]: result }));
  }

  async function onCreateDesign(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    setDesignData(null);
    resetJobState();

    try {
      const created = await createDesign({
        name: name.trim() || "untitled-design",
        ttlHours: Number(ttlHours) || 24,
      });

      const persistedDesign = {
        designId: created.design_id,
        editKey: created.edit_key,
        viewKey: created.view_key,
        expiresAt: created.expires_at,
      };

      saveCurrentDesign(persistedDesign);
      setCurrentDesign(persistedDesign);
      setMessage("Design created and saved to localStorage.");
    } catch (err) {
      setError(err.message || "Failed to create design.");
    } finally {
      setLoading(false);
    }
  }

  async function onLoadSavedDesign() {
    if (!currentDesign) {
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const design = await getDesign({
        designId: currentDesign.designId,
        key: currentDesign.viewKey || currentDesign.editKey,
      });
      setDesignData(design);
      resetJobState();
      setMessage("Loaded saved design from backend.");
    } catch (err) {
      if (err.status === 410) {
        handleDesignExpired();
      } else {
        setError(err.message || "Failed to load saved design.");
      }
    } finally {
      setLoading(false);
    }
  }

  function onClearSavedDesign() {
    clearCurrentDesign();
    setCurrentDesign(null);
    setDesignData(null);
    resetJobState();
    setMessage("Saved design cleared from this browser.");
    setError("");
  }

  async function onSubmitJob() {
    if (!currentDesign) {
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const job = await submitDesignJob({
        designId: currentDesign.designId,
        key: currentDesign.editKey,
        payload: {
          inlet: {
            Po: 1e5,
            To: 300.0,
            cp: 1005.0,
            gamma: 1.4,
          },
          Re_surf: 4e5,
          mean_line: {
            type: "turbine_cascade",
            span: [0.01, 0.011],
            Alpha: [40.0, -65.0],
            Ma2: 0.6,
            Yh: 0.029,
            htr: 0.99,
          },
          annulus: {
            AR_gap: [1.0, 1.0],
            AR_chord: 2.0,
          },
          blades: [
            {
              spf: 0.5,
              thick: [0.05, 0.12, 0.3, 0.0, 0.03, 0.18],
              camber: [10.0, -2.0, 0.0],
            },
          ],
          mesh: {
            type: "h",
            AR_cusp: 2.0,
            ni_cusp: 5,
            yplus: 30.0,
            resolution_factor: 0.5,
          },
          nblade: [
            {
              Co: 0.7,
            },
          ],
          solver: {
            type: "ember",
            n_step: 2000,
            n_step_avg: 500,
          },
          post_process: [
            {
              type: "sections",
            },
            {
              type: "contour",
              coord: "spf",
              value: 0.5,
              variable: "Ma_rel",
            },
          ],
        },
      });
      const nextJobId = job.job_id || job.id;
      upsertJob(job);
      setLatestJobId(nextJobId || null);
      setMonitoringEnabled(true);
      setMessage(`Submitted compute job${nextJobId ? ` (${nextJobId})` : ""}.`);
    } catch (err) {
      if (err.status === 410) {
        handleDesignExpired();
      } else {
        setError(err.message || "Failed to submit job.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function onLoadJobHistory() {
    if (!currentDesign) {
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await getDesignJobs({
        designId: currentDesign.designId,
        key: currentDesign.viewKey || currentDesign.editKey,
      });
      const history = response.jobs || [];
      setJobs(history);

      const nextStatusMap = {};
      history.forEach((job) => {
        const jobId = job.job_id || job.id;
        if (jobId) {
          nextStatusMap[jobId] = (job.status || "unknown").toLowerCase();
        }
      });
      statusByJobIdRef.current = nextStatusMap;

      if (history.length > 0) {
        setLatestJobId(history[0].job_id || history[0].id || null);
      } else {
        setLatestJobId(null);
      }

      const succeededJobs = history.filter(
        (job) => (job.status || "").toLowerCase() === "succeeded",
      );
      await Promise.all(
        succeededJobs.map((job) => fetchAndStoreJobResult(job.job_id || job.id)),
      );

      const hasActiveJobs = history.some((job) => {
        const status = (job.status || "unknown").toLowerCase();
        return status === "queued" || status === "running";
      });
      setMonitoringEnabled(hasActiveJobs);

      setMessage(`Loaded ${history.length} jobs from backend history.`);
    } catch (err) {
      if (err.status === 410) {
        handleDesignExpired();
      } else if (err.status === 403) {
        setError("Key mismatch. The saved key cannot access this design.");
      } else if (err.status === 404) {
        setError("Design not found on backend. It may have been removed.");
      } else {
        setError(err.message || "Failed to load job history.");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!monitoringEnabled || activeJobs.length === 0) {
      return undefined;
    }

    let cancelled = false;
    let intervalId;

    const pollActiveJobs = async () => {
      try {
        const snapshots = await Promise.all(
          activeJobs.map(async (job) => {
            const jobId = job.job_id || job.id;
            const statusResponse = await getJobStatus({ jobId });
            return { jobId, statusResponse };
          }),
        );

        for (const snapshot of snapshots) {
          if (cancelled) {
            return;
          }

          const { jobId, statusResponse } = snapshot;
          const nextStatus = (statusResponse.status || "unknown").toLowerCase();
          const previousStatus = statusByJobIdRef.current[jobId];

          upsertJob(statusResponse);

          if (previousStatus !== nextStatus) {
            statusByJobIdRef.current[jobId] = nextStatus;
            setLatestJobId(jobId);
            setMessage(`Job ${jobId} status: ${nextStatus}`);
          }

          if (nextStatus === "succeeded" && !jobResults[jobId]) {
            try {
              const result = await getJobResult({ jobId });
              if (!cancelled) {
                setJobResults((prev) => ({ ...prev, [jobId]: result }));
                setMessage(`Job ${jobId} completed successfully.`);
              }
            } catch (err) {
              if (!cancelled) {
                setError(err.message || `Failed to fetch result for job ${jobId}.`);
              }
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to poll job status.");
        }
      }
    };

    intervalId = window.setInterval(pollActiveJobs, 2000);
    pollActiveJobs();

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [activeJobs, jobResults, monitoringEnabled]);

  return (
    <main className="app">
      <h1>Protoblade Frontend Starter</h1>
      <p className="muted">
        First-step MVP: create a design, store keys locally, and reload it later.
      </p>

      <section className="card">
        <h2>New Design</h2>
        <form onSubmit={onCreateDesign} className="form">
          <label>
            Design name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="my-first-design"
            />
          </label>

          <label>
            TTL (hours)
            <input
              type="number"
              min="1"
              value={ttlHours}
              onChange={(e) => setTtlHours(e.target.value)}
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? "Working..." : "Create Design"}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Saved Design</h2>
        {!currentDesign ? (
          <p className="muted">No saved design in localStorage.</p>
        ) : (
          <div>
            <p>
              <strong>design_id:</strong> {currentDesign.designId}
            </p>
            <p>
              <strong>expires_at:</strong> {currentDesign.expiresAt || "n/a"}
            </p>
            <p>
              <strong>status:</strong> {isExpired ? "expired" : "active"}
            </p>
            <div className="actions">
              <button onClick={onLoadSavedDesign} disabled={loading || isExpired}>
                Load Saved Design
              </button>
              <button onClick={onLoadJobHistory} disabled={loading || isExpired}>
                Load Job History
              </button>
              <button onClick={onSubmitJob} disabled={loading || isExpired}>
                Submit Job
              </button>
              <button onClick={onClearSavedDesign} type="button" className="secondary">
                Clear Saved Design
              </button>
            </div>
          </div>
        )}
      </section>

      {message ? <p className="message ok">{message}</p> : null}
      {error ? <p className="message error">{error}</p> : null}

      {designData ? (
        <section className="card">
          <h2>Design Response</h2>
          <pre>{JSON.stringify(designData, null, 2)}</pre>
        </section>
      ) : null}

      {latestJob ? (
        <section className="card">
          <h2>Latest Job</h2>
          <p>
            <strong>live status:</strong> {latestJob.status || "unknown"}
          </p>
          <pre>{JSON.stringify(latestJob, null, 2)}</pre>
        </section>
      ) : null}

      {jobs.length > 0 ? (
        <section className="card">
          <h2>Job History</h2>
          <ul className="jobs-list">
            {jobs.map((job) => {
              const jobId = job.job_id || job.id;
              return (
                <li key={jobId} className="job-row">
                  <strong>{jobId}</strong> - {job.status || "unknown"}
                  {job.error ? <span className="job-error"> (error: {job.error})</span> : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {Object.keys(jobResults).length > 0 ? (
        <section className="card">
          <h2>Job Results</h2>
          {Object.entries(jobResults).map(([jobId, result]) => (
            <div key={jobId} className="job-result-block">
              <p>
                <strong>{jobId}</strong>
              </p>
              <pre>{JSON.stringify(result, null, 2)}</pre>
            </div>
          ))}
        </section>
      ) : null}
    </main>
  );
}

export default App;
