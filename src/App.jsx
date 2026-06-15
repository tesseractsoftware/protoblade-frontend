import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer";
import NavigationBar from "./components/NavigationBar";
import LandingPage from "./LandingPage";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
