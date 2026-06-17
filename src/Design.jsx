import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useState } from "react";

const Mode = { WIZARD: "WIZARD", STANDARD: "STANDARD" };

export default function Design() {
  const [selectedMode, setSelectedMode] = useState(null);

  return (
    <main>
      <NavigationBar />
      <div className="design">
        <div className="design_content">
          <h1>Design</h1>
          <div className="design_content_buttons">
            <button
              onClick={(e) => setSelectedMode(Mode.WIZARD)}
              className={selectedMode === Mode.WIZARD ? "selected" : ""}
            >
              Wizard Mode
            </button>
            <button
              onClick={(e) => setSelectedMode(Mode.STANDARD)}
              className={selectedMode === Mode.STANDARD ? "selected" : ""}
            >
              Standard Mode
            </button>
          </div>
          {selectedMode === Mode.WIZARD && <p>Wizard mode selected</p>}

          {selectedMode === Mode.STANDARD && <p>Standard mode selected</p>}
        </div>
      </div>
    </main>
  );
}
