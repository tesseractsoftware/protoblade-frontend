import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import { getJobResult } from "./api/protobladeAPI";
import { useParams } from "react-router-dom";

export default function JobDetails() {
  const [error, setError] = useState("");
  const [job, setJob] = useState(null);

  let { id } = useParams();

  useEffect(() => {
    async function loadJob() {
      try {
        const fetchedJob = await getJobResult({ jobId: id });
        setJob(fetchedJob);
        console.log(fetchedJob);
      } catch (error) {
        setError(error);
      }
    }
    loadJob();
  }, [id]);

  return (
    <div>
      <NavigationBar />
      <p>Job Detials page</p>
    </div>
  );
}
