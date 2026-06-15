import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer";
import NavigationBar from "./components/NavigationBar";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<NavigationBar />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;