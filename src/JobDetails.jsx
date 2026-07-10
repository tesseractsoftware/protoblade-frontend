import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import { getJobResult } from "./api/protobladeAPI";
import { useParams } from "react-router-dom";
import "./styles/JobDetails.css";
import XRViewGraph from "./components/XRViewGraph";
import { IoAlertCircleOutline } from "react-icons/io5";
import BladeGraph from "./components/BladeGraph";

export default function JobDetails() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");
  const [job, setJob] = useState(null);

  let { id } = useParams();

  useEffect(() => {
    async function loadJob() {
      try {
        setLoading(true);
        const fetchedJob = await getJobResult({ jobId: id });
        setJob(fetchedJob);
        console.log(fetchedJob);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    loadJob();
  }, [id]);

  const meanlineResults = job?.result?.summary?.meanline_results;

  const nameLabels = {
    "Alpha[0]": "Inlet Alpha",
    "Alpha[1]": "Outlet Alpha",
    "Beta[0]": "Inlet Beta",
    "Beta[1]": "Outlet Beta",
    "span[0]": "Inlet Span",
    "span[1]": "Outlet Span",
    Ma2: "Exit Mach Number",
    RR: "Reaction Ratio",
    Yh: "Energy Loss Coefficient",
    Ys: "Entropy Loss Coefficient",
    htr: "Hub To Tip Ratio",
  };

  const bladeRows = [
    {
      id: "blade-row-1",
      label: "Blade Row 1",
    },
  ];

  return (
    <div>
      <NavigationBar />

      <main className="job_details">
        <h1 className="job_details_title">Job Details</h1>

        {loading && (
          <div className="loading_section">
            <div className="loading_spinner" />
          </div>
        )}

        {error && (
          <div className="job_details_error">
            <IoAlertCircleOutline />
            <p>{error.messager || "Failed to load job result"}</p>
          </div>
        )}

        {job && (
          <section className="job_result">
            <div className="job_result_header">
              <div className="job_result_id">
                <p>Job ID:</p>
                <p>{job.job_id}</p>
              </div>
              <span className={`status_badge status_${job.status}`}>
                {job.status}
              </span>
            </div>

            <p className="job_summary">{job.result?.summary?.summary}</p>

            <div className="job_meta">
              <p>
                Input size:{" "}
                <span>{job.result?.summary?.input_size ?? "-"}</span>
              </p>
              <p>
                Artifacts: <span>{job.result?.artifacts?.length ?? 0}</span>
              </p>
            </div>

            {meanlineResults && (
              <div className="job_table_wrapper">
                <div className="job_table_title">
                  <h3>Meanline Results</h3>
                  <span>{Object.keys(meanlineResults).length} variables</span>
                </div>

                <table className="job_table">
                  <thead>
                    <tr>
                      <th>Variable</th>
                      <th>Nominal</th>
                      <th>Actual</th>
                      <th>Error Abs</th>
                      <th>Error Rel %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(meanlineResults).map(([name, value]) => (
                      <tr key={name}>
                        <td>{nameLabels[name] ?? name}</td>
                        <td>{value.Nominal ?? "-"}</td>
                        <td>{value.Actual ?? "-"}</td>
                        <td>{value.Err_abs ?? "-"}</td>
                        <td>{value["Err_rel/%"] ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="job_graph_wrapper">
              <div className="job_graph_title">
                <div>
                  <h3>XR View</h3>
                  <p>
                    Hub, casing, leading edge, trailing edge and cross lines
                  </p>
                </div>
              </div>

              <div className="job_xrview_card">
                <div className="xr_chart_box">
                  <XRViewGraph />
                </div>
              </div>
            </div>
            <div className="job_graph_wrapper">
              <div className="job_graph_title">
                <div>
                  <h3>Blade View</h3>
                  <p>
                    Hub, casing, leading edge, trailing edge and cross lines
                  </p>
                </div>
              </div>

              <div className="blade_graph_section">
                {bladeRows.map((row) => (
                  <div key={row.id}>
                    <p className="row_label">{row.label}</p>
                    <div className="">
                      <div className="blade_chart_box">
                        <BladeGraph />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
