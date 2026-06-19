import { useState } from "react";

export default function AnnulusInputs({ setSelectedInputSection }) {
  const [annulusType, setAnnulusType] = useState("");

  const [numberOfRows, setNumberOfRows] = useState(0);

  const handleNumberOfRowsChange = (e) => {
    setNumberOfRows(e.target.value);
  };

  //State to manage the inputs
  const [defaultValues, setDefaultValues] = useState({
    AR_gap: [],
    AR_chord: [],
  });

  const [fixedAxialChordValues, setFixedAxialChordValues] = useState({
    cx_gap: [],
    cx_row: [],
  });

  const onChangeAnnulusType = (e) => {
    setAnnulusType(e.target.value);
  };

  const handledefaultValuesChange = (e, index) => {
    const name = e.target.name;
    const value = e.target.value;

    setDefaultValues((prevDefaultValues) => {
      const updatedArray = [...prevDefaultValues[name]];
      updatedArray[index] = value;
      return {
        ...prevDefaultValues,
        [name]: updatedArray,
      };
    });
  };

  const handleAxialChordValuesChange = (e, index) => {
    setFixedAxialChordValues((prevAxialChordValues) => {
      const name = e.target.name;
      const value = e.target.value;

      const updatedArray = [...(prevAxialChordValues[name] ?? [])];
      updatedArray[index] = value;
      return {
        ...prevAxialChordValues,
        [name]: updatedArray,
      };
    });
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
      {annulusType === "default" ||
        (annulusType === "fixed_axial_chord" && (
          <div className="annulus_default">
            <div className="annulus_single_input">
              <label>
                <span>
                  Enter number of rows
                  <span className="accordion_input_mandatory"> *</span>
                </span>
                <input
                  type="number"
                  name="numberOfRowsInput"
                  onChange={handleNumberOfRowsChange}
                />
              </label>
            </div>

            {numberOfRows > 0 && annulusType === "default" && (
              <div>
                {Array.from({ length: numberOfRows }).map((_, index) => {
                  return (
                    <div className="accordion_inputs" key={index}>
                      <label>
                        <span>
                          Meridional chord aspect ratio <small>(-)</small>
                          <span className="accordion_input_mandatory"> *</span>
                        </span>
                        <input
                          type="number"
                          name="AR_gap"
                          value={defaultValues.AR_gap[index] ?? ""}
                          onChange={(e) => handledefaultValuesChange(e, index)}
                        />
                      </label>
                      <label>
                        <span>
                          Span to meridional chord aspect ratio{" "}
                          <small>(-)</small>
                          <span className="accordion_input_mandatory"> *</span>
                        </span>
                        <input
                          type="number"
                          name="AR_chord"
                          value={defaultValues.AR_chord[index] ?? ""}
                          onChange={(e) => handledefaultValuesChange(e, index)}
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}

      {numberOfRows > 0 && annulusType === "fixed_axial_chord" && (
        <div>
          {Array.from({ length: numberOfRows }).map((_, index) => {
            return (
              <div className="accordion_inputs" key={index}>
                <label>
                  <span>
                    Axial Gap <small>(m)</small>
                    <span className="accordion_input_mandatory"> *</span>
                  </span>
                  <input
                    type="number"
                    name="cx_gap"
                    value={fixedAxialChordValues.cx_gap[index] ?? ""}
                    onChange={(e) => handleAxialChordValuesChange(e, index)}
                  />
                </label>
                <label>
                  <span>
                    Axial chord <small>(m)</small>
                    <span className="accordion_input_mandatory"> *</span>
                  </span>
                  <input
                    type="number"
                    name="cx_row"
                    value={fixedAxialChordValues.cx_row[index] ?? ""}
                    onChange={(e) => handleAxialChordValuesChange(e, index)}
                  />
                </label>
              </div>
            );
          })}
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
