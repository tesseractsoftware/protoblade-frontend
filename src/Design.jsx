import "./styles/Design.css";

import NavigationBar from "./components/NavigationBar";
import { useEffect, useState } from "react";
import { FiInfo, FiMinusCircle, FiPlusCircle } from "react-icons/fi";
import InletInputs from "./components/Inputs/InletInputs";
import SurfaceReynoldsNumberInputs from "./components/Inputs/SurfaceReynoldsNumberInputs";
import MeanInputs from "./components/Inputs/MeanInputs";
import AnnulusInputs from "./components/Inputs/AnnulusInputs";
import NBladeInputs from "./components/Inputs/NBladeInputs";
import SummaryInputs from "./components/Inputs/SummaryInputs";
import { LuSparkles } from "react-icons/lu";
import BladesInputs from "./components/Inputs/BladesInputs";
import { templates } from "./data/designTemplates";
import { HiOutlineTemplate } from "react-icons/hi";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import AccordionItem from "./components/AccordionItem";
import { titleInfo } from "./data/titleInfo";
import MachineInformationInputs from "./components/Inputs/MachineInformationInputs";
import { MdOutlineErrorOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";

const allSectionUnlocked = [
  "MACHINEINFO",
  "INLET",
  "REYNOLDS_NUMBER",
  "MEAN",
  "ANNULUS",
  "BLADES",
  "NBLADES",
  "SUMMARY",
];

export default function Design() {
  const [selectedInputSection, setSelectedInputSection] =
    useState("MACHINEINFO");

  const [unlockedSection, setUnlockedSection] = useState(["MACHINEINFO"]);

  const unlockSectionAndGoNext = (nextSectionId) => {
    setUnlockedSection((prevUnlockedSection) => {
      if (prevUnlockedSection.includes(nextSectionId)) {
        return prevUnlockedSection;
      }

      return [...prevUnlockedSection, nextSectionId];
    });

    setSelectedInputSection(nextSectionId);
  };

  const isSectionUnlocked = (sectionId) => unlockedSection.includes(sectionId);
  const [showTemplates, setShowTemplates] = useState(false);

  const [info, setInfo] = useState("");

  const [designName, setDesignName] = useState("");
  const [numberOfRows, setNumberOfRows] = useState("");

  const [error, setError] = useState("");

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

    setUnlockedSection(allSectionUnlocked);
  };

  const SAVED_DESIGN_KEY = "protoblade-saved-designs";

  const [savedDesigns, setSavedDesigns] = useState(() => {
    return JSON.parse(localStorage.getItem(SAVED_DESIGN_KEY)) || {};
  });

  console.log(savedDesigns);

  const MAX_SAVED_DESIGNS = 10;
  const [savedDesignsError, setSavedDesignsError] = useState("");

  useEffect(() => {
    const savedDesignCount = Object.keys(savedDesigns).length;

    if (savedDesignCount >= MAX_SAVED_DESIGNS) {
      setSavedDesignsError(
        "You can only save up to 10 designs. Your inputs can still be completed, but new designs will not be saved.",
      );
    } else {
      setSavedDesignsError("");
    }
  }, [savedDesigns]);
  const saveDesignDraft = () => {
    const designKey = designName.trim().toLowerCase().replace(/\s+/g, "-");

    const isExistingDesign = savedDesigns[designKey];
    const savedDesignCount = Object.keys(savedDesigns).length;

    if (!isExistingDesign && savedDesignCount >= MAX_SAVED_DESIGNS) {
      return;
    }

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

      unlockedSection,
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

    const sections = design.unlockedSection ?? ["MACHINEINFO"];

    setUnlockedSection(sections);
    setSelectedInputSection(sections[sections.length - 1]);
  };

  const clearSavedDesigns = () => {
    localStorage.removeItem(SAVED_DESIGN_KEY);
    setSavedDesigns({});
  };

  const clearSavedDesign = (keyToDelete) => {
    const previouslySaved = JSON.parse(localStorage.getItem(SAVED_DESIGN_KEY));
    const updatedSavedDesignsArr = Object.entries(previouslySaved).filter(
      ([key]) => key !== keyToDelete,
    );
    const updatedSavedDesigns = Object.fromEntries(updatedSavedDesignsArr);
    localStorage.setItem(SAVED_DESIGN_KEY, JSON.stringify(updatedSavedDesigns));

    setSavedDesigns(updatedSavedDesigns);
  };

  return (
    <main>
      <NavigationBar />
      {error && (
        <div className="design_main_error_box">
          <div>
            <strong>Something went wrong.</strong>
            <p>{error}</p>
          </div>
          <button
            type="button"
            className="design_main_error_close"
            onClick={() => setError("")}
          >
            <IoClose />
          </button>
        </div>
      )}
      {Object.keys(savedDesigns).length > 0 && (
        <div className="saved_designs_section">
          <div
            className={`saved_designs_content ${showSavedDesigns ? "open" : ""}`}
          >
            <div
              className={`saved_designs_title ${showSavedDesigns ? "open" : ""}`}
            >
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
                      <div
                        key={key}
                        className="saved_design_box"
                        onClick={() => setSavedDesign(design)}
                      >
                        <button
                          type="button"
                          className="clear_saved_design"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearSavedDesign(key);
                          }}
                        >
                          <IoClose />
                        </button>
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
                      </div>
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
            Build your blade design step by step, or start from a predefined
            setup.
          </p>

          <div className="template">
            <div className="template_toggle">
              <div>
                <h2>Start from a template</h2>
                <p>
                  Use a ready-made setup to quickly populate the form. You can
                  still edit every value afterwards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplates((prev) => !prev)}
              >
                {showTemplates ? "Hide templates" : "Choose a template"}
              </button>
            </div>
            {showTemplates && (
              <div className="template_section">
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
          </div>

          {savedDesignsError && (
            <div className="design_error_box">
              <div className="design_error_box_title">
                <MdOutlineErrorOutline />
                <span>Save Limit Reached</span>
              </div>
              <p>{savedDesignsError}</p>
            </div>
          )}

          <section className="design-accordion">
            <AccordionItem
              id="MACHINEINFO"
              title="Machine Information"
              infoText={titleInfo.machineInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("MACHINEINFO")}
            >
              <MachineInformationInputs
                onNext={() => unlockSectionAndGoNext("INLET")}
                designName={designName}
                setDesignName={setDesignName}
                numberOfRows={numberOfRows}
                setNumberOfRows={setNumberOfRows}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="INLET"
              title="Inlet"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("INLET")}
            >
              <InletInputs
                onBack={() => setSelectedInputSection("MACHINEINFO")}
                onNext={() => unlockSectionAndGoNext("REYNOLDS_NUMBER")}
                inletValues={inletValues}
                setInletValues={setInletValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="REYNOLDS_NUMBER"
              title="Surface Reynolds Number"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("REYNOLDS_NUMBER")}
            >
              <SurfaceReynoldsNumberInputs
                onBack={() => setSelectedInputSection("INLET")}
                onNext={() => unlockSectionAndGoNext("MEAN")}
                surfaceReynoldsValues={surfaceReynoldsValues}
                setSurfaceReynoldsValues={setSurfaceReynoldsValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="MEAN"
              title="Mean Line Parameters"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("MEAN")}
            >
              <MeanInputs
                onBack={() => setSelectedInputSection("REYNOLDS_NUMBER")}
                onNext={() => unlockSectionAndGoNext("ANNULUS")}
                meanLineType={meanLineType}
                setMeanLineType={setMeanLineType}
                turbineCascadeValues={turbineCascadeValues}
                setTurbineCascadeValues={setTurbineCascadeValues}
                axialTurbineValues={axialTurbineValues}
                setAxialTurbineValues={setAxialTurbineValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="ANNULUS"
              title="Annulus"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("ANNULUS")}
            >
              <AnnulusInputs
                onBack={() => setSelectedInputSection("MEAN")}
                onNext={() => unlockSectionAndGoNext("BLADES")}
                annulusType={annulusType}
                setAnnulusType={setAnnulusType}
                numberOfRows={numberOfRows}
                defaultValues={defaultValues}
                setDefaultValues={setDefaultValues}
                fixedAxialChordValues={fixedAxialChordValues}
                setFixedAxialChordValues={setFixedAxialChordValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="BLADES"
              title="Blades"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("BLADES")}
            >
              <BladesInputs
                onBack={() => setSelectedInputSection("ANNULUS")}
                onNext={() => unlockSectionAndGoNext("NBLADES")}
                bladesValues={bladesValues}
                setBladesValues={setBladesValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="NBLADES"
              title="Blade Numbers"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("NBLADES")}
            >
              <NBladeInputs
                onBack={() => setSelectedInputSection("BLADES")}
                onNext={() => unlockSectionAndGoNext("SUMMARY")}
                nBladeValues={nBladeValues}
                setNBladeValues={setNBladeValues}
                saveDesignDraft={saveDesignDraft}
              />
            </AccordionItem>

            <AccordionItem
              id="SUMMARY"
              title="Summary"
              infoText={titleInfo.inletInfo}
              selectedInputSection={selectedInputSection}
              setSelectedInputSection={setSelectedInputSection}
              info={info}
              setInfo={setInfo}
              disabled={!isSectionUnlocked("SUMMARY")}
            >
              <SummaryInputs
                onBack={() => setSelectedInputSection("NBLADES")}
                designName={designName}
                numberOfRows={numberOfRows}
                inletValues={inletValues}
                surfaceReynoldsValues={surfaceReynoldsValues}
                meanLineType={meanLineType}
                turbineCascadeValues={turbineCascadeValues}
                axialTurbineValues={axialTurbineValues}
                annulusType={annulusType}
                defaultValues={defaultValues}
                fixedAxialChordValues={fixedAxialChordValues}
                bladesValues={bladesValues}
                nBladeValues={nBladeValues}
                setError={setError}
              />
            </AccordionItem>
          </section>
        </div>
      </div>
    </main>
  );
}
