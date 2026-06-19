import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useState } from "react";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import InletInputs from "./components/InletInputs";
import SurfaceReynoldsNumberInputs from "./components/SurfaceReynoldsNumberInputs";
import MeanInputs from "./components/MeanInputs";
import AnnulusInputs from "./components/AnnulusInputs";
import NBladeInputs from "./components/NBladeInputs";
import { FaMinus, FaMinusCircle, FaPlusCircle } from "react-icons/fa";

const Mode = { WIZARD: "WIZARD", STANDARD: "STANDARD" };

export default function Design() {
  const [selectedMode, setSelectedMode] = useState("STANDARD");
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
              onClick={() => setSelectedMode(Mode.STANDARD)}
              className={selectedMode === Mode.STANDARD ? "selected" : ""}
            >
              Standard Mode
            </button>
            <button
              onClick={() => setSelectedMode(Mode.WIZARD)}
              className={selectedMode === Mode.WIZARD ? "selected" : ""}
            >
              Wizard Mode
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
                <div
                  className={`accordion_header_icon ${selectedInputSection === "INLET" ? "open" : ""}`}
                >
                  {selectedInputSection === "INLET" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>

              <div
                className={`accordion_content ${selectedInputSection === "INLET" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <InletInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                </div>
              </div>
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
                <div
                  className={`accordion_header_icon ${selectedInputSection === "REYNOLDS_NUMBER" ? "open" : ""}`}
                >
                  {selectedInputSection === "REYNOLDS_NUMBER" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              <div
                className={`accordion_content ${selectedInputSection === "REYNOLDS_NUMBER" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <SurfaceReynoldsNumberInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                </div>
              </div>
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
                <div
                  className={`accordion_header_icon_other ${selectedInputSection === "MEAN" ? "open" : ""}`}
                >
                  <FiPlusCircle />
                </div>
              </div>
              <div
                className={`accordion_content ${selectedInputSection === "MEAN" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <MeanInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                </div>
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
                <div
                  className={`accordion_header_icon ${selectedInputSection === "ANNULUS" ? "open" : ""}`}
                >
                  {selectedInputSection === "ANNULUS" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              <div
                className={`accordion_content ${selectedInputSection === "ANNULUS" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <AnnulusInputs
                    setSelectedInputSection={setSelectedInputSection}
                  />
                </div>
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
                <div
                  className={`accordion_header_icon ${selectedInputSection === "BLADES" ? "open" : ""}`}
                >
                  {selectedInputSection === "BLADES" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              <div
                className={`accordion_content ${selectedInputSection === "BLADES" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <p>Content</p>
                </div>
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
                <div
                  className={`accordion_header_icon ${selectedInputSection === "NBLADE" ? "open" : ""}`}
                >
                  {selectedInputSection === "NBLADE" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              <div
                className={`accordion_content ${selectedInputSection === "NBLADE" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <NBladeInputs
                    setSelectedInputSection={selectedInputSection}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
