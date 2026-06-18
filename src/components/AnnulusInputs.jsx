import { useState } from "react";

export default function AnnulusInputs({ setSelectedInputSection }) {
  const [annulusType, setAnnulusType] = useState("");

  //State to manage the inputs
  const [defaultValues, setDefaultValues] = useState({
    AR_gap: [],
    AR_gapText: "",
    AR_chord: [],
    AR_chordText: "",
  });

  const [fixedAxialChordValues, setFixedAxialChordValues] = useState({
    cx_gap: [],
    cx_gapText: "",
    cx_row: [],
    cx_rowText: "",
  });

  const onChangeAnnulusType = (e) => {
    setAnnulusType(e.target.value);
  };

  const handledefaultValuesChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    const arrayName = name.replace("Text", "");

    const floatArray = value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "")
      .map(Number);

    setDefaultValues((prevDefaultValues) => ({
      ...prevDefaultValues,
      [name]: value,
      [arrayName]: floatArray,
    }));
  };

  const handleAxialChordValuesChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    const arrayName = name.replace("Text", "");

    const floatArray = value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "")
      .map(Number);

    setFixedAxialChordValues((prevAxialChordValues) => ({
      ...prevAxialChordValues,
      [name]: value,
      [arrayName]: floatArray,
    }));
  };

  const notSelectedAnnulusType = annulusType === "";

  const hasEmptyDefaultInput = Object.values(defaultValues).some(
    (value) => value === "",
  );

  const hasEmptyFixedAxialChordInput = Object.values(
    fixedAxialChordValues,
  ).some((value) => value === "");

  return (
    <div className="accordion_content">
      <div className="accordion_select_wrapper">
        <label>
          <span>
            Select Annulus Type
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <select
            name="annulusType"
            onChange={onChangeAnnulusType}
            value={annulusType}
          >
            <option value="">Select Annulus Type</option>
            <option value="default">Default</option>
            <option value="fixed_axial_chord">Fixed Axial Chord</option>
          </select>
        </label>
      </div>
      {annulusType === "default" && (
        <div className="accordion_inputs">
          <label>
            <span>
              Meridional chord aspect ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <span className="accordion_input_commas">
              Enter multiple values separated by commas, e.g. : 1.0, 1.2
            </span>
            <input
              type="text"
              name="AR_gapText"
              value={defaultValues.AR_gapText}
              onChange={handledefaultValuesChange}
            />
          </label>
          <label>
            <span>
              Span to meridional chord aspect ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <span className="accordion_input_commas">
              Enter multiple values separated by commas, e.g. : 1.0, 1.2
            </span>
            <input
              type="text"
              name="AR_chordText"
              value={defaultValues.AR_chordText}
              onChange={handledefaultValuesChange}
            />
          </label>
        </div>
      )}

      {annulusType === "fixed_axial_chord" && (
        <div className="accordion_inputs">
          <label>
            <span>
              Axial Gap <small>(m)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <span className="accordion_input_commas">
              Enter multiple values separated by commas, e.g. : 1.0, 1.2
            </span>
            <input
              type="text"
              name="cx_gapText"
              value={fixedAxialChordValues.cx_gapText}
              onChange={handleAxialChordValuesChange}
            />
          </label>
          <label>
            <span>
              Axial chord <small>(m)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <span className="accordion_input_commas">
              Enter multiple values separated by commas, e.g. : 1.0, 1.2
            </span>
            <input
              type="text"
              name="cx_rowText"
              value={fixedAxialChordValues.cx_rowText}
              onChange={handleAxialChordValuesChange}
            />
          </label>
        </div>
      )}
      <div className="accordion_controls">
        <button type="button" onClick={() => setSelectedInputSection("MEAN")}>
          Back
        </button>
        <button
          type="button"
          disabled={
            notSelectedAnnulusType ||
            (annulusType === "default" && hasEmptyDefaultInput) ||
            (annulusType === "fixed_axial_chord" &&
              hasEmptyFixedAxialChordInput)
          }
          onClick={() => setSelectedInputSection("BLADES")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
