import { useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function BladesInputs({
  setSelectedInputSection,
  bladesValues,
  setBladesValues,
  saveDesignDraft,
}) {
  const [errors, setErrors] = useState({});

  const handleChange = (e, rowIndex) => {
    setErrors({});
    const { name, value } = e.target;
    setBladesValues((prev) =>
      prev.map((row, i) => (i === rowIndex ? { ...row, [name]: value } : row)),
    );
  };

  const hasEmptyInput = bladesValues.some((blade) =>
    Object.values(blade).some((value) => value === ""),
  );

  const hasErrors = Object.keys(errors).length > 0;

  function validateInputs() {
    let validationErrors = {};

    const thickValues = bladesValues.map((blade) => blade.thick);

    const isThickValidInput = thickValues.every((value) => {
      const validNumberListRegex = /^\s*\d*\.?\d+\s*(,\s*\d*\.?\d+\s*)*$/;

      return validNumberListRegex.test(value);
    });

    if (!isThickValidInput) {
      validationErrors.thick =
        "Thickness values must only contain numbers separated by commas. Number must be above 0.";
    }

    const camberValues = bladesValues.map((blade) => blade.camber);

    const isCamberValidInput = camberValues.every((value) => {
      const validNumberListRegex = /^\s*-?\d*\.?\d+\s*(,\s*-?\d*\.?\d+\s*)*$/;

      return validNumberListRegex.test(value);
    });

    if (!isCamberValidInput) {
      validationErrors.camber =
        "Camber values must only contain numbers separated by commas.";
    }

    return validationErrors;
  }

  function onClickNext() {
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    saveDesignDraft();
    setSelectedInputSection("NBLADE");
  }

  return (
    <div>
      {bladesValues.map((blade, index) => (
        <div key={index}>
          <p className="annulus_row_label">Blade Row {index + 1}</p>
          <div className="accordion_inputs">
            <label>
              <span>
                Span fraction to evaluate chords <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="spf"
                value={blade.spf}
                onChange={(e) => handleChange(e, index)}
              />
            </label>
          </div>
          <div className="accordion_inputs">
            <label>
              <span>
                Thickness values as a ratio of chord <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <p className="accordion_input_commasPrompt">
                Multiple values should be seperated by an array
              </p>
              <input
                type="text"
                name="thick"
                value={blade.thick}
                onChange={(e) => handleChange(e, index)}
              />
            </label>
            <label>
              <span>
                Camber angle <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <p className="accordion_input_commasPrompt">
                Multiple values should be seperated by an array
              </p>
              <input
                type="text"
                name="camber"
                value={blade.camber}
                onChange={(e) => handleChange(e, index)}
              />
            </label>
          </div>
        </div>
      ))}
      {Object.keys(errors).length > 0 && (
        <div className="accordion_error_box">
          <div className="accordion_error_box_title">
            <MdOutlineErrorOutline />
            <span>Please fix the following errors:</span>
          </div>

          <ul>
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="accordion_controls">
        <button
          type="button"
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Back
        </button>
        <button
          type="button"
          disabled={hasEmptyInput || hasErrors}
          onClick={() => onClickNext()}
        >
          Next
        </button>
      </div>
    </div>
  );
}
