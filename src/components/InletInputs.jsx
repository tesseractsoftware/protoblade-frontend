import { useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function InletInputs({ setSelectedInputSection }) {
  //State to manage the inputs
  const [values, setValues] = useState({ Po: "", To: "", cp: "", gamma: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setErrors({});
    setValues((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(values).some((value) => value === "");
  const hasErrors = Object.keys(errors).length > 0;

  function validateInputs() {
    let validationErrors = {};
    if (values.Po < 0) {
      validationErrors.Po = "Total pressure cannot be less than 0";
    }
    if (values.To < 0) {
      validationErrors.To = "Total temperature cannot be less than 0";
    }
    if (values.cp < 0) {
      validationErrors.cp = "Specific heat constant cannot be less than 0";
    }
    if (values.gamma < 0) {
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
            Total pressure <small>(Pa)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="Po"
            value={values.Po}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Total temperature <small>(K)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="To"
            value={values.To}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Specific heat constant{" "}
            <small>
              (Jkg<sup>-1</sup>K<sup>-1</sup>)
            </small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="cp"
            value={values.cp}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>
            Ratio of specific heats <small>(-)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="gamma"
            value={values.gamma}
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
