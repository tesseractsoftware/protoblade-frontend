import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import "./styles/Job.css";

export default function Jobs() {
  const [userJobs, setUserJobs] = useState({});

  const userSavedJobs = localStorage.getItem("protoblade-saved-job");
  console.log(userSavedJobs);

  return (
    <main>
      <NavigationBar />
      <div className="job">
        <h2>All Jobs</h2>
      </div>
    </main>
  );
}
