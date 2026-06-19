import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useState } from "react";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import InletInputs from "./components/InletInputs";
import SurfaceReynoldsNumberInputs from "./components/SurfaceReynoldsNumberInputs";
import MeanInputs from "./components/MeanInputs";
import AnnulusInputs from "./components/AnnulusInputs";
import NBladeInputs from "./components/NBladeInputs";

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
              onClick={() => setSelectedMode(Mode.WIZARD)}
              className={selectedMode === Mode.WIZARD ? "selected" : ""}
            >
              Wizard Mode
            </button>
            <button
              onClick={() => setSelectedMode(Mode.STANDARD)}
              className={selectedMode === Mode.STANDARD ? "selected" : ""}
            >
              Standard Mode
            </button>
          </div>
          <section className="design-accordion">
            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "INLET" ? "" : "INLET",
                  )
                }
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

            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "REYNOLDS_NUMBER"
                      ? ""
                      : "REYNOLDS_NUMBER",
                  )
                }
              >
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
              {selectedInputSection === "REYNOLDS_NUMBER" && (
                <SurfaceReynoldsNumberInputs
                  setSelectedInputSection={setSelectedInputSection}
                />
              )}
            </div>

            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "MEAN" ? "" : "MEAN",
                  )
                }
              >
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
                {selectedInputSection === "MEAN" && (
                  <MeanInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                )}
              </div>
            </div>
            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "ANNULUS" ? "" : "ANNULUS",
                  )
                }
              >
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
                {selectedInputSection === "ANNULUS" && (
                  <AnnulusInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                )}
              </div>
            </div>

            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "BLADES" ? "" : "BLADES",
                  )
                }
              >
                <p>Blades</p>
                {selectedInputSection === "BLADES" ? (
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
                {selectedInputSection === "BLADES" && <p>Content</p>}
              </div>
            </div>

            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "NBLADE" ? "" : "NBLADE",
                  )
                }
              >
                <p>N Blades</p>
                {selectedInputSection === "NBLADE" ? (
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
                {selectedInputSection === "NBLADE" && (
                  <NBladeInputs
                    setSelectedInputSection={selectedInputSection}
                  />
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
