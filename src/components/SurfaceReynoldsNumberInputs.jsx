import { useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function SurfaceReynoldsNumberInputs({
  setSelectedInputSection,
}) {
  //State to manage the inputs
  const [values, setValues] = useState({ re_surf: "" });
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
    if (values.re_surf < 0) {
      validationErrors.re_surf =
        "Surface Reynolds Number cannot be less than 0";
    }

    return validationErrors;
  }

  function onClickNext() {
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSelectedInputSection("MEAN");
  }
  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Surface Reynolds Number <small>(-)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="re_surf"
            value={values.re_surf}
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
        <button type="button" onClick={() => setSelectedInputSection("INLET")}>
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
