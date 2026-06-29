import { useState } from "react";
import { FiInfo } from "react-icons/fi";

export default function AnnulusInputs({
  setSelectedInputSection,
  annulusType,
  setAnnulusType,
  numberOfRows,
  defaultValues,
  setDefaultValues,
  fixedAxialChordValues,
  setFixedAxialChordValues,
  saveDesignDraft,
}) {
  const [info, setInfo] = useState("");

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

  const finalGapIndex = Number(numberOfRows);

  function onClickNext() {
    saveDesignDraft();
    setSelectedInputSection("BLADES");
  }

  return (
    <div>
      <div className="accordion_select_wrapper">
        <label>
          <span>
            Select Annulus Type
            <span className="accordion_input_mandatory"> *</span>
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) =>
                  prevInfo === "annulusType" ? "" : "annulusType",
                );
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "annulusType" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                The default annulus uses aspect ratios instead of direct chord
                lengths. The fixed axial chord annulus lets you directly set
                physical axial gaps and axial chord lengths.
              </p>
            </div>
          )}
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

      {numberOfRows > 0 && annulusType === "default" && (
        <div>
          {Array.from({ length: numberOfRows }).map((_, index) => {
            return (
              <div key={index}>
                <p className="annulus_row_label">Blade Row {index + 1}</p>
                <div className="accordion_inputs" key={index}>
                  <label>
                    <span>
                      Meridional chord aspect ratio <small>(-)</small>
                      <span className="accordion_input_mandatory"> *</span>
                      <span
                        className="accordion_inputs_info_icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInfo((prevInfo) =>
                            prevInfo === `meridionalChordAspectRatio-${index}`
                              ? ""
                              : `meridionalChordAspectRatio-${index}`,
                          );
                        }}
                      >
                        <FiInfo />
                      </span>
                    </span>
                    {info === `meridionalChordAspectRatio-${index}` && (
                      <div className="accordion_inputs_info">
                        <div className="accordion_inputs_info_title">
                          <FiInfo />
                          <span>Info</span>
                        </div>
                        <p>
                          Meridional chord aspect ratio for the gap spacing.
                        </p>
                      </div>
                    )}
                    <input
                      type="number"
                      name="AR_gap"
                      value={defaultValues.AR_gap[index] ?? ""}
                      onChange={(e) => handledefaultValuesChange(e, index)}
                    />
                  </label>
                  <label>
                    <span>
                      Span to meridional chord aspect ratio <small>(-)</small>
                      <span className="accordion_input_mandatory"> *</span>
                      <span
                        className="accordion_inputs_info_icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInfo((prevInfo) =>
                            prevInfo ===
                            `spanMeridionalChordAspectRatio-${index}`
                              ? ""
                              : `spanMeridionalChordAspectRatio-${index}`,
                          );
                        }}
                      >
                        <FiInfo />
                      </span>
                    </span>
                    {info === `spanMeridionalChordAspectRatio-${index}` && (
                      <div className="accordion_inputs_info">
                        <div className="accordion_inputs_info_title">
                          <FiInfo />
                          <span>Info</span>
                        </div>
                        <p> Ratio bewteen span and meridional chord.</p>
                      </div>
                    )}
                    <input
                      type="number"
                      name="AR_chord"
                      value={defaultValues.AR_chord[index] ?? ""}
                      onChange={(e) => handledefaultValuesChange(e, index)}
                    />
                  </label>
                </div>
              </div>
            );
          })}
          <p className="annulus_row_label">Exit Gap</p>

          <div className="accordion_inputs">
            <label>
              <span>
                Meridional chord aspect ratio <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>

              <input
                type="number"
                name="AR_gap"
                value={defaultValues.AR_gap[finalGapIndex] ?? ""}
                onChange={(e) => handledefaultValuesChange(e, finalGapIndex)}
              />
            </label>
          </div>
        </div>
      )}

      {numberOfRows > 0 && annulusType === "fixed_axial_chord" && (
        <div>
          {Array.from({ length: numberOfRows }).map((_, index) => {
            return (
              <div key={index}>
                <p className="annulus_row_label">Blade Row {index + 1}</p>
                <div className="accordion_inputs" key={index}>
                  <label>
                    <span>
                      Axial Gap <small>(m)</small>
                      <span className="accordion_input_mandatory"> *</span>
                      <span
                        className="accordion_inputs_info_icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInfo((prevInfo) =>
                            prevInfo === `axialGap-${index}`
                              ? ""
                              : `axialGap-${index}`,
                          );
                        }}
                      >
                        <FiInfo />
                      </span>
                    </span>
                    {info === `axialGap-${index}` && (
                      <div className="accordion_inputs_info">
                        <div className="accordion_inputs_info_title">
                          <FiInfo />
                          <span>Info</span>
                        </div>
                        <p>Axial gaps between inlet, rows, and exit.</p>
                      </div>
                    )}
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
                      <span
                        className="accordion_inputs_info_icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInfo((prevInfo) =>
                            prevInfo === `axialChord-${index}`
                              ? ""
                              : `axialChord-${index}`,
                          );
                        }}
                      >
                        <FiInfo />
                      </span>
                    </span>
                    {info === `axialChord-${index}` && (
                      <div className="accordion_inputs_info">
                        <div className="accordion_inputs_info_title">
                          <FiInfo />
                          <span>Info</span>
                        </div>
                        <p>Axial chord length of each blade row.</p>
                      </div>
                    )}
                    <input
                      type="number"
                      name="cx_row"
                      value={fixedAxialChordValues.cx_row[index] ?? ""}
                      onChange={(e) => handleAxialChordValuesChange(e, index)}
                    />
                  </label>
                </div>
              </div>
            );
          })}
          <p className="annulus_row_label">Exit Gap</p>

          <div className="accordion_inputs">
            <label>
              <span>
                Axial Gap <small>(m)</small>
                <span className="accordion_input_mandatory"> *</span>
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === `axialGap-${finalGapIndex}`
                        ? ""
                        : `axialGap-${finalGapIndex}`,
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === `axialGap-${finalGapIndex}` && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Axial gaps between inlet, rows, and exit.</p>
                </div>
              )}
              <input
                type="number"
                name="cx_gap"
                value={fixedAxialChordValues.cx_gap[finalGapIndex] ?? ""}
                onChange={(e) => handleAxialChordValuesChange(e, finalGapIndex)}
              />
            </label>
          </div>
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
          onClick={() => onClickNext()}
        >
          Next
        </button>
      </div>
    </div>
  );
}
