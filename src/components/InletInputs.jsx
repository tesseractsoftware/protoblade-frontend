import { useState } from "react";
import { FiInfo } from "react-icons/fi";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function InletInputs({
  setSelectedInputSection,
  inletValues,
  setInletValues,
  saveDesignDraft,
}) {
  const [info, setInfo] = useState("");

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
    saveDesignDraft();
    setSelectedInputSection("REYNOLDS_NUMBER");
  }

  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Total Pressure <small>(Pa)</small>
            <span className="accordion_input_mandatory"> *</span>
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) => (prevInfo === "Po" ? "" : "Po"));
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "Po" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                Total pressure at the inlet. This is the pressure the flow would
                have if slowed down without losses. Must be above 0.
              </p>
            </div>
          )}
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
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) => (prevInfo === "To" ? "" : "To"));
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "To" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                Total temperature at the inlet. This is the temperature of the
                flow including its kinetic energy effect. Must be above 0
              </p>
            </div>
          )}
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
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) => (prevInfo === "cp" ? "" : "cp"));
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "cp" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                Specific heat capacity at constant pressure. It tells the solver
                how much energy is needed to raise the gas temperature. Must be
                above 0.
              </p>
            </div>
          )}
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
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) => (prevInfo === "gamma" ? "" : "gamma"));
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "gamma" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                Ratio of specific heats. This affects compressible-flow
                calculations such as Mach number and pressure/temperature
                relations.
              </p>
            </div>
          )}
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
        <button
          type="button"
          onClick={() => setSelectedInputSection("NUMBEROFROWS")}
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
