import { useState } from "react";

export default function NBladeInputs({ setSelectedInputSection }) {
  //State to manage the inputs
  const [values, setValues] = useState({ Co: "" });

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
            Circulation coefficient <small>(-)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="co"
            value={values.co}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="accordion_controls">
        <button
          type="button"
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Back
        </button>
        <button type="button" disabled={hasEmptyInput}>
          Review
        </button>
      </div>
    </div>
  );
}
