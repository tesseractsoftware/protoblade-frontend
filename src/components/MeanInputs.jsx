import { useState } from "react";

export default function MeanInputs({ setSelectedInputSection }) {
  //State to manage the inputs

  const [selectValue, setSelectValue] = useState({ meanLineType: "" });
  const [values, setValues] = useState({});

  const handleChangeSelect = (e) => {
    setSelectValue({ [e.target.name]: e.target.value });
  };

  const handleChange = (e) => {
    setValues((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(selectValue).some(
    (select) => select === "",
  );
  return (
    <div className="accordion_content">
      <div className="accordion_select_wrapper">
        <label>
          <span>
            Mean Line Type Select
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <select
            name="meanLineType"
            value={selectValue.meanLineType}
            onChange={handleChangeSelect}
          >
            <option value="">Select mean line type</option>
            <option value="turbine_cascade">Turbine Cascade</option>
            <option value="axial_turbine">Axial Turbine</option>
          </select>
        </label>
      </div>

      {selectValue.meanLineType === "turbine_cascade" && (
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
              Exit Mach number{" "}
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
              Energy loss coeffienct{" "}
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
              Inlet hub to tip ratio{" "}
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
              Outlet ot inlet radius ration{" "}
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
              Inlet and outlet pitch angles{" "}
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
          onClick={(e) => setSelectedInputSection("REYNOLDS_NUMBER")}
        >
          Back
        </button>
        <button
          type="button"
          disabled={hasEmptyInput}
          onClick={(e) => setSelectedInputSection("ANNULUS")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
