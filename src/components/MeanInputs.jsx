import { useState } from "react";

export default function MeanInputs({ setSelectedInputSection }) {
  //State to manage the inputs

  const [meanLineType, setMeanLineType] = useState("");
  const [values, setValues] = useState({});

  const handleChangeMeanLineType = (e) => {
    setMeanLineType(e.target.value);
  };

  const handleChange = (e) => {
    setValues((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const notSelectMeanLineType = meanLineType === "";
  return (
    <div className="accordion_content">
      <div className="accordion_select_wrapper">
        <label>
          <span>
            Select Mean Line Type
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <select
            name="meanLineType"
            value={meanLineType.meanLineType}
            onChange={handleChangeMeanLineType}
          >
            <option value="">Select Mean Line Type</option>
            <option value="turbine_cascade">Turbine Cascade</option>
            <option value="axial_turbine">Axial Turbine</option>
          </select>
        </label>
      </div>

      {meanLineType === "turbine_cascade" && (
        <div className="accordion_inputs">
          <label>
            <span>
              Inlet Span<small> m</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="inletSpan"
              value={values.span || ""}
              onChange={handleChange}
            />
          </label>
          <label>
            <span>
              Outlet Span<small> m</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="outletSpan"
              value={values.span || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Inlet yaw angle <small>deg</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="inletAlpha"
              value={values.Alpha || ""}
              onChange={handleChange}
            />
          </label>
          <label>
            <span>
              Outlet yaw angle <small>deg</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="outletAlpha"
              value={values.Alpha || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Exit Mach number <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Ma2"
              value={values.Ma2 || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Energy loss coeffient <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Yh"
              value={values.Yh || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Inlet hub to tip ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="htr"
              value={values.htr || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Outlet ot inlet radius ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="RR"
              value={values.RR || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              Inlet and outlet pitch angles <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Beta"
              value={values.Beta || ""}
              onChange={handleChange}
            />
          </label>
        </div>
      )}
      <div className="accordion_controls">
        <button
          type="button"
          onClick={() => setSelectedInputSection("REYNOLDS_NUMBER")}
        >
          Back
        </button>
        <button
          type="button"
          disabled={notSelectMeanLineType}
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
