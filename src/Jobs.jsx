import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import "./styles/Job.css";
import { getJobStatus } from "./api/protobladeAPI";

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

        console.log("Jobs Fetched: ", jobs);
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
      <div className="job">
        <h2>All Jobs</h2>
      </div>
    </main>
  );
}
