import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useEffect, useState } from "react";
import { FiInfo, FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import InletInputs from "./components/InletInputs";
import SurfaceReynoldsNumberInputs from "./components/SurfaceReynoldsNumberInputs";
import MeanInputs from "./components/MeanInputs";
import AnnulusInputs from "./components/AnnulusInputs";
import NBladeInputs from "./components/NBladeInputs";
import SummaryInputs from "./components/SummaryInputs";
import { LuSparkles } from "react-icons/lu";
import NumberOfRowsInputs from "./components/NumberOfRowsInputs";
import BladesInputs from "./components/BladesInputs";
import { templates } from "./data/designTemplates";
import { HiOutlineTemplate } from "react-icons/hi";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Mode = { WIZARD: "WIZARD", STANDARD: "STANDARD" };

export default function Design() {
  const [selectedMode, setSelectedMode] = useState("STANDARD");
  const [selectedInputSection, setSelectedInputSection] =
    useState("NUMBEROFROWS");
  const [showTemplates, setShowTemplates] = useState(false);

  const [info, setInfo] = useState("");

  const [designName, setDesignName] = useState("");
  const [numberOfRows, setNumberOfRows] = useState("");

  //Inlet Values
  const [inletValues, setInletValues] = useState({
    Po: "",
    To: "",
    cp: "",
    gamma: "",
  });
  //Surface Reynolds value
  const [surfaceReynoldsValues, setSurfaceReynoldsValues] = useState({
    re_surf: "",
  });
  //Mean Inputs
  const [meanLineType, setMeanLineType] = useState("");
  const [turbineCascadeValues, setTurbineCascadeValues] = useState({
    span: ["", ""],
    Alpha: ["", ""],
    Ma2: "",
    Yh: "",
    htr: "",
  });

  const [axialTurbineValues, setAxialTurbineValues] = useState({
    mdot: "",
    rrms: "",
    psi: "",
    phi2: "",
    Ma2: "",
    fac_Ma3_rel: "",
    zeta: ["", ""],
    Ys: ["", ""],
  });
  //Annulus Inputs
  const [annulusType, setAnnulusType] = useState("");
  const [defaultValues, setDefaultValues] = useState({
    AR_gap: [],
    AR_chord: [],
  });

  const [fixedAxialChordValues, setFixedAxialChordValues] = useState({
    cx_gap: [],
    cx_row: [],
  });
  // Blades inputs
  const [bladesValues, setBladesValues] = useState([]);

  // N Blade Inputs
  const [nBladeValues, setNBladeValues] = useState([]);

  useEffect(() => {
    const n = Number(numberOfRows);
    if (!n || n < 1) {
      return;
    }

    setBladesValues((prevBladesValues) =>
      Array.from(
        { length: n },
        (_, i) => prevBladesValues[i] ?? { spf: "", thick: "", camber: "" },
      ),
    );

    setNBladeValues((prevNBladeValues) =>
      Array.from({ length: n }, (_, i) => prevNBladeValues[i] ?? { Co: "" }),
    );
  }, [numberOfRows]);

  const applyTemplate = (template) => {
    setInletValues(template.inletValues);
    setSurfaceReynoldsValues(template.surfaceReynoldsValues);

    setMeanLineType(template.meanLineType);

    if (template.meanLineType === "turbine_cascade") {
      setTurbineCascadeValues(template.turbineCascadeValues);
    }
    if (template.meanLineType === "axial_turbine") {
      setAxialTurbineValues(template.axialTurbineValues);
    }

    setAnnulusType(template.annulusType);
    setNumberOfRows(template.numberOfRows);

    if (template.annulusType === "default") {
      setDefaultValues(template.defaultValues);
    }

    if (template.annulusType === "fixed_axial_chord") {
      setFixedAxialChordValues(template.fixedAxialChordValues);
    }

    setBladesValues(template.bladeValues);

    setNBladeValues(template.nBladeValues);
  };

  const SAVED_DESIGN_KEY = "protoblade-saved-designs";

  const [savedDesigns, setSavedDesigns] = useState(() => {
    return JSON.parse(localStorage.getItem(SAVED_DESIGN_KEY)) || {};
  });

  const saveDesignDraft = () => {
    const designKey = designName.trim().toLowerCase().replace(/\s+/g, "-");

    const designDraft = {
      designName,
      numberOfRows,
      inletValues,
      surfaceReynoldsValues,

      meanLineType,
      turbineCascadeValues,
      axialTurbineValues,

      annulusType,
      defaultValues,
      fixedAxialChordValues,

      bladesValues,
      nBladeValues,
    };

    const updatedSavedDesigns = {
      ...savedDesigns,
      [designKey]: designDraft,
    };

    setSavedDesigns(updatedSavedDesigns);

    localStorage.setItem(SAVED_DESIGN_KEY, JSON.stringify(updatedSavedDesigns));
  };

  const [showSavedDesigns, setShowSavedDesigns] = useState(true);

  const setSavedDesign = (design) => {
    setDesignName(design.designName);
    setNumberOfRows(design.numberOfRows);
    setInletValues(design.inletValues);
    setSurfaceReynoldsValues(design.surfaceReynoldsValues);
    setMeanLineType(design.meanLineType);
    setTurbineCascadeValues(design.turbineCascadeValues);
    setAxialTurbineValues(design.axialTurbineValues);
    setAnnulusType(design.annulusType);
    setDefaultValues(design.defaultValues);
    setFixedAxialChordValues(design.fixedAxialChordValues);
    setBladesValues(design.bladesValues);
    setNBladeValues(design.nBladeValues);
  };

  const clearSavedDesigns = () => {
    localStorage.removeItem(SAVED_DESIGN_KEY);
    setSavedDesigns({});
  };

  return (
    <main>
      <NavigationBar />
      {Object.keys(savedDesigns).length > 0 && (
        <div className="saved_designs_section">
          <div
            className={`saved_designs_content ${showSavedDesigns ? "open" : ""}`}
          >
            <div className="saved_designs_title">
              <h2>Saved Designs </h2>
              <span
                onClick={() =>
                  setShowSavedDesigns(
                    (prevShowSavedDesings) => !prevShowSavedDesings,
                  )
                }
              >
                {showSavedDesigns ? <IoIosArrowDown /> : <IoIosArrowUp />}
              </span>
            </div>
            {showSavedDesigns && (
              <div>
                <div className="saved_designs">
                  {Object.entries(savedDesigns).map(([key, design]) => {
                    return (
                      <button
                        type="button"
                        key={key}
                        className="saved_design_box"
                        onClick={(e) => setSavedDesign(design)}
                      >
                        <span className="saved_design_icon">
                          <HiOutlineTemplate />
                        </span>
                        <div className="saved_design_text">
                          <p>{design.designName || key}</p>
                          <small>
                            {design.meanLineType === "axial_turbine"
                              ? "Axial Turbine"
                              : design.meanLineType === "turbine_cascade"
                                ? "Turbine Cascade"
                                : null}
                          </small>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="clear_saved_designs_section">
                  <button type="button" onClick={() => clearSavedDesigns()}>
                    clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="design">
        <div className="design_content">
          <h1>Design</h1>
          <p className="design_content_explanation">
            Choose how you want to create your blade design
          </p>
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

          <div className="template_toggle">
            <button
              type="button"
              onClick={() => setShowTemplates((prev) => !prev)}
            >
              {showTemplates ? "Hide templates" : "Use predefined templates"}
            </button>

            <p>Quickly fill the form using a ready-made blade design setup.</p>
          </div>

          {showTemplates && (
            <div className="template">
              <h3>Templates</h3>
              <div className="template_boxes">
                <button
                  type="button"
                  className="template_box"
                  onClick={() => applyTemplate(templates.axialTurbine)}
                >
                  <span className="template_box_icon">
                    <LuSparkles />
                  </span>
                  <p>Single Stage Axial Turbine</p>
                </button>
                <button
                  type="button"
                  className="template_box"
                  onClick={() => applyTemplate(templates.turbineCascade)}
                >
                  <span className="template_box_icon">
                    <LuSparkles />
                  </span>
                  <p>Turbine Cascade</p>
                </button>
              </div>
            </div>
          )}

          <section className="design-accordion">
            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "NUMBEROFROWS" ? "" : "NUMBEROFROWS",
                  )
                }
              >
                <p>
                  Number of Rows
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "NUMBEROFROWS" ? "" : "NUMBEROFROWS",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
                <div
                  className={`accordion_header_icon ${selectedInputSection === "NUMBEROFROWS" ? "open" : ""}`}
                >
                  {selectedInputSection === "NUMBEROFROWS" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              {info === "NUMBEROFROWS" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>This is the number of rows that the turbine has.</p>
                </div>
              )}
              <div
                className={`accordion_content ${selectedInputSection === "NUMBEROFROWS" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <NumberOfRowsInputs
                    setSelectedInputSection={setSelectedInputSection}
                    designName={designName}
                    setDesignName={setDesignName}
                    numberOfRows={numberOfRows}
                    setNumberOfRows={setNumberOfRows}
                    saveDesignDraft={saveDesignDraft}
                  />
                </div>
              </div>
            </div>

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
                    inletValues={inletValues}
                    setInletValues={setInletValues}
                    saveDesignDraft={saveDesignDraft}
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
                    surfaceReynoldsValues={surfaceReynoldsValues}
                    setSurfaceReynoldsValues={setSurfaceReynoldsValues}
                    saveDesignDraft={saveDesignDraft}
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
                  className={`accordion_header_icon ${selectedInputSection === "MEAN" ? "open" : ""}`}
                >
                  {selectedInputSection === "MEAN" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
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
                    meanLineType={meanLineType}
                    setMeanLineType={setMeanLineType}
                    turbineCascadeValues={turbineCascadeValues}
                    setTurbineCascadeValues={setTurbineCascadeValues}
                    axialTurbineValues={axialTurbineValues}
                    setAxialTurbineValues={setAxialTurbineValues}
                    saveDesignDraft={saveDesignDraft}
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
                    annulusType={annulusType}
                    setAnnulusType={setAnnulusType}
                    numberOfRows={numberOfRows}
                    defaultValues={defaultValues}
                    setDefaultValues={setDefaultValues}
                    fixedAxialChordValues={fixedAxialChordValues}
                    setFixedAxialChordValues={setFixedAxialChordValues}
                    saveDesignDraft={saveDesignDraft}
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
                  <BladesInputs
                    setSelectedInputSection={setSelectedInputSection}
                    bladesValues={bladesValues}
                    setBladesValues={setBladesValues}
                    saveDesignDraft={saveDesignDraft}
                  />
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
                    setSelectedInputSection={setSelectedInputSection}
                    nBladeValues={nBladeValues}
                    setNBladeValues={setNBladeValues}
                    saveDesignDraft={saveDesignDraft}
                  />
                </div>
              </div>
            </div>
            <div className={`accordion_item`}>
              <div
                className="accordion_header"
                onClick={() =>
                  setSelectedInputSection((prevSelectedInput) =>
                    prevSelectedInput === "SUMMARY" ? "" : "SUMMARY",
                  )
                }
              >
                <p>
                  Summary
                  <span
                    className="accordion_header_info_icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfo((prevInfo) =>
                        prevInfo === "SUMMARY" ? "" : "SUMMARY",
                      );
                    }}
                  >
                    <FiInfo />
                  </span>
                </p>
                <div
                  className={`accordion_header_icon ${selectedInputSection === "SUMMARY" ? "open" : ""}`}
                >
                  {selectedInputSection === "SUMMARY" ? (
                    <FiMinusCircle />
                  ) : (
                    <FiPlusCircle />
                  )}
                </div>
              </div>
              {info === "SUMMARY" && (
                <div className="accordion_header_info">
                  <div className="accordion_header_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    The summary section shows all of your selected design inputs
                    before sumbitting to the solver.
                  </p>
                </div>
              )}
              <div
                className={`accordion_content ${selectedInputSection === "SUMMARY" ? "open" : ""}`}
              >
                <div className="accordion_content_inner">
                  <SummaryInputs
                    setSelectedInputSection={setSelectedInputSection}
                    inletValues={inletValues}
                    surfaceReynoldsValues={surfaceReynoldsValues}
                    meanLineType={meanLineType}
                    turbineCascadeValues={turbineCascadeValues}
                    axialTurbineValues={axialTurbineValues}
                    annulusType={annulusType}
                    numberOfRows={numberOfRows}
                    defaultValues={defaultValues}
                    fixedAxialChordValues={fixedAxialChordValues}
                    bladesValues={bladesValues}
                    nBladeValues={nBladeValues}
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
