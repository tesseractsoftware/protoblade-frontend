import { useState } from "react";

export default function InletInputs({ setSelectedInputSection }) {
  //State to manage the inputs
  const [values, setValues] = useState({ Po: "", To: "", cp: "", gamma: "" });

  const handleChange = (e) => {
    setValues((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(values).some((value) => value === "");

  return (
    <div className="accordion_content">
      <form action="">
        <div className="accordion_inputs">
          <label>
            <span>
              Total pressure
              <small> (Pa)</small>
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
              Total temperature<small> (K)</small>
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
              Specific heat constant
              <small>
                (Jkg<sup>-1K</sup>
                <sup>^-1</sup>)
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
              Ratio of specific heats{" "}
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
        <div className="accordion_controls">
          <button type="button" disabled>
            Back
          </button>
          <button
            type="button"
            disabled={hasEmptyInput}
            onClick={(e) => setSelectedInputSection("REYNOLDS_NUMBER")}
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
}
