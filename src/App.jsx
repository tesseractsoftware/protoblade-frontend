import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import NavigationBar from "./components/NavigationBar";
import LandingPage from "./LandingPage";
import Design from "./Design";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/design" element={<Design />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
