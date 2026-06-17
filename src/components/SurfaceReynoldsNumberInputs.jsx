import { useState } from "react";

export default function SurfaceReynoldsNumberInputs({
  setSelectedInputSection,
}) {
  //State to manage the inputs
  const [values, setValues] = useState({ re_surf: "" });

  const handleChange = (e) => {
    setValues((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(values).some((value) => value === "");
  return (
    <div className="accordion_content">
      <div className="accordion_inputs">
        <label>
          <span>
            Surface Reynolds Number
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
      <div className="accordion_controls">
        <button type="button" onClick={(e) => setSelectedInputSection("INLET")}>
          Back
        </button>
        <button
          type="button"
          disabled={hasEmptyInput}
          onClick={(e) => setSelectedInputSection("MEAN")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
