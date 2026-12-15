import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import NavigationBar from "./components/NavigationBar";
import LandingPage from "./LandingPage";
// import AboutUs from "./AboutUs"; // TEMP (holding page): hidden until launch

// Lazy-loaded so the landing page doesn't download chart.js, and so the
// build-time pre-render (src/entry-server.jsx) never imports browser-only
// chart code.
const Design = lazy(() => import("./Design"));
const Jobs = lazy(() => import("./Jobs"));
const JobDetails = lazy(() => import("./JobDetails"));

function App() {
  return (
    <>
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/design" element={<Design />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            {/* TEMP (holding page): hidden until launch
            <Route path="/about" element={<AboutUs />} />
            */}
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
