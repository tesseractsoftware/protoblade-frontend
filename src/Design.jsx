import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useState } from "react";
import { FiInfo, FiMinusCircle, FiPlusCircle } from "react-icons/fi";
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

  const [info, setInfo] = useState();

  return (
    <main>
      <NavigationBar />
      <div className="design">
        <div className="design_content">
          <h1>Design</h1>
          <p className="design_content_explanation">Choose how you want to create your blade design</p>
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
                <p>
                  Inlet
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "INLET" ? "" : "INLET",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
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
              {info === "INLET" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The Inlet section describes the gas conditions before it
                    enters the blade design. These values define the starting
                    thermodynamic state of the flow.
                  </p>
                </div>
              )}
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
                <p>
                  Surface Reynolds Number
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "REYNOLDS_NUMBER" ? "" : "REYNOLDS_NUMBER",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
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
              {info === "REYNOLDS_NUMBER" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The Surface Reynolds Number controls the Reynolds number
                    based on the suction surface length. In simple terms, it
                    helps describe whether the flow behaves more like low-speed
                    viscous flow or high-speed turbulent flow.
                  </p>
                </div>
              )}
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
                <p>
                  Mean
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "MEAN" ? "" : "MEAN",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
                <div
                  className={`accordion_header_icon_other ${selectedInputSection === "MEAN" ? "open" : ""}`}
                >
                  <FiPlusCircle />
                </div>
              </div>
              {info === "MEAN" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The Mean Line section is one of the most important parts. It
                    defines the main aerodynamic design. Instead of designing
                    every 3D detail straight away, the solver first uses a
                    simplified line through the machine to estimate flow angles,
                    velocities, areas, and radii.
                  </p>
                </div>
              )}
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
                <p>
                  Annulus
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "ANNULUS" ? "" : "ANNULUS",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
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
              {info === "ANNULUS" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The Annulus section defines the physical flow passage around
                    the machine: the space between hub and casing where the
                    air/gas flows. It controls chord lengths, gaps, and the
                    overall layout of the blade rows.
                  </p>
                </div>
              )}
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
                <p>
                  Blades
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "BLADES" ? "" : "BLADES",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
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
              {info === "BLADES" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The Blades section controls the shape of the blade section.
                    This is where the user adjusts thickness and camber. These
                    values affect the blade geometry, so this section would
                    benefit from a visual preview.
                  </p>
                </div>
              )}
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
                <p>
                  N Blades
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "NBLADE" ? "" : "NBLADE",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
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
              {info === "NBLADE" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The N Blade section controls blade count/load through the
                    circulation coefficient. In simple terms, this helps the
                    solver decide how many blades are needed for the desired
                    loading.
                  </p>
                </div>
              )}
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
