import { useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function InletInputs({
  setSelectedInputSection,
  inletValues,
  setInletValues,
}) {
  //State to manage the inputs

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setErrors({});
    setInletValues((prevInletValue) => ({
      ...prevInletValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(inletValues).some(
    (value) => value === "",
  );
  const hasErrors = Object.keys(errors).length > 0;

  function validateInputs() {
    let validationErrors = {};
    if (inletValues.Po < 0) {
      validationErrors.Po = "Total pressure cannot be less than 0";
    }
    if (inletValues.To < 0) {
      validationErrors.To = "Total temperature cannot be less than 0";
    }
    if (inletValues.cp < 0) {
      validationErrors.cp = "Specific heat constant cannot be less than 0";
    }
    if (inletValues.gamma < 0) {
      validationErrors.gamma = "Ratio of specific heats cannot be less than 0";
    }

    return validationErrors;
  }

  function onClickNext() {
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSelectedInputSection("REYNOLDS_NUMBER");
  }

  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Total Pressure <small>(Pa)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="Po"
            value={inletValues.Po}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Total Temperature <small>(K)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="To"
            value={inletValues.To}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Specific Heat Constant{" "}
            <small>
              (Jkg<sup>-1</sup>K<sup>-1</sup>)
            </small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="cp"
            value={inletValues.cp}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Ratio of Specific Heats <small>(-)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="gamma"
            value={inletValues.gamma}
            onChange={handleChange}
          />
        </label>
      </div>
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
        <button type="button" disabled>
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
