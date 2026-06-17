import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useState } from "react";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import InletInputs from "./components/InletInputs";

const Mode = { WIZARD: "WIZARD", STANDARD: "STANDARD" };

export default function Design() {
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedInputSection, setSelectedInputSection] = useState("INLET");

  return (
    <main>
      <NavigationBar />
      <div className="design">
        <div className="design_content">
          <h1>Design</h1>
          <p>Choose how you want to create your blade design</p>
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
          <section className="design-accordion">
            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={(e) => setSelectedInputSection("INLET")}
              >
                <p>Inlet</p>
                {selectedInputSection === "INLET" ? (
                  <div className="accordion_header_icon">
                    <FiMinusCircle />
                  </div>
                ) : (
                  <div className="accordion_header_icon">
                    <FiPlusCircle />
                  </div>
                )}
              </div>
              {selectedInputSection === "INLET" && (
                <InletInputs
                  setSelectedInputSection={setSelectedInputSection}
                />
              )}
            </div>

            <div
              className={`accordion_item ${selectedInputSection === "REYNOLDS_NUMBER" ? "selected-input-section" : ""}`}
              onClick={(e) => setSelectedInputSection("REYNOLDS_NUMBER")}
            >
              <div className="accordion_header">
                <p>Surface Reynolds Number</p>
                {selectedInputSection === "REYNOLDS_NUMBER" ? (
                  <div className="accordion_header_icon">
                    <FiMinusCircle />
                  </div>
                ) : (
                  <div className="accordion_header_icon">
                    <FiPlusCircle />
                  </div>
                )}
              </div>
              <div className="accordion_content">
                {selectedInputSection === "REYNOLDS_NUMBER" && (
                  <div className="accordion_inputs">
                    <label>
                      <span>Surface Reynolds Number</span>
                      <input type="number" name="re_surf" required />
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div
              className={`accordion_item ${selectedInputSection === "MEAN" ? "selected-input-section" : ""}`}
              onClick={(e) => setSelectedInputSection("MEAN")}
            >
              <div className="accordion_header">
                <p>Mean</p>
                {selectedInputSection === "MEAN" ? (
                  <div className="accordion_header_icon">
                    <FiMinusCircle />
                  </div>
                ) : (
                  <div className="accordion_header_icon">
                    <FiPlusCircle />
                  </div>
                )}
              </div>
              <div className="accordion_content">
                {selectedInputSection === "MEAN" && <p>Content</p>}
              </div>
            </div>
            <div
              className={`accordion_item ${selectedInputSection === "ANNULUS" ? "selected-input-section" : ""}`}
              onClick={(e) => setSelectedInputSection("ANNULUS")}
            >
              <div className="accordion_header">
                <p>Annulus</p>
                {selectedInputSection === "ANNULUS" ? (
                  <div className="accordion_header_icon">
                    <FiMinusCircle />
                  </div>
                ) : (
                  <div className="accordion_header_icon">
                    <FiPlusCircle />
                  </div>
                )}
              </div>
              <div className="accordion_content">
                {selectedInputSection === "ANNULUS" && <p>Content</p>}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
