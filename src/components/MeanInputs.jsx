import { useState } from "react";

export default function MeanInputs({ setSelectedInputSection }) {
  //State to manage the inputs

  const [meanLineType, setMeanLineType] = useState("");
  const [turbineCascadeValues, setTurbineCascadeValues] = useState({
    span: ["", ""],
    Alpha: ["", ""],
    Ma2: "",
    Yh: "",
    htr: "",
    RR: "",
    Beta: "",
  });

  const [axialTurbineValues, setAxialTurbineValues] = useState({
    mdot: "",
    rrms: "",
    psi: "",
    phi2: "",
    Ma2: "",
    facMa3_rel: "",
    zeta: ["", ""],
    Ys: ["", ""],
  });

  const handleChangeMeanLineType = (e) => {
    setMeanLineType(e.target.value);
  };

  const handleTurbineChange = (e) => {
    setTurbineCascadeValues((prevTurbineCascadeValue) => ({
      ...prevTurbineCascadeValue,
      [e.target.name]: e.target.value,
    }));
  };

  const handleTurbineArrayChange = (fieldName, index, e) => {
    setTurbineCascadeValues((prevTurbineCascadeValue) => {
      const updatedArray = [...prevTurbineCascadeValue[fieldName]];
      updatedArray[index] = e.target.value;
      return {
        ...prevTurbineCascadeValue,
        [fieldName]: updatedArray,
      };
    });
  };

  const handleAxialChange = (e) => {
    setAxialTurbineValues((prevAxialTurbineValue) => ({
      ...prevAxialTurbineValue,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAxialArrayChange = (fieldName, index, e) => {
    setAxialTurbineValues((prevAxialTurbineValue) => {
      const updatedArray = [...prevAxialTurbineValue[fieldName]];
      updatedArray[index] = e.target.value;
      return {
        ...prevAxialTurbineValue,
        [fieldName]: updatedArray,
      };
    });
  };

  const notSelectMeanLineType = meanLineType === "";

  const isTurbineValuesEmpty =
    turbineCascadeValues.span.every((value) => value === "") ||
    turbineCascadeValues.Alpha.every((value) => value === "") ||
    turbineCascadeValues.Ma2 === "" ||
    turbineCascadeValues.Yh === "" ||
    turbineCascadeValues.htr === "" ||
    turbineCascadeValues.RR === "" ||
    turbineCascadeValues.Beta === "";

  const isAxialValuesEmpty =
    axialTurbineValues.mdot === "" ||
    axialTurbineValues.rrms === "" ||
    axialTurbineValues.psi === "" ||
    axialTurbineValues.phi2 === "" ||
    axialTurbineValues.Ma2 === "" ||
    axialTurbineValues.facMa3_rel === "" ||
    axialTurbineValues.zeta.every((value) => value === "") ||
    axialTurbineValues.Ys.every((value) => value === "");

  return (
    <div>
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
          <div className="accordion_inputs_pair">
            <label>
              <span>
                Inlet Span<small> (m)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="inletSpan"
                value={turbineCascadeValues.span[0]}
                onChange={(e) => handleTurbineArrayChange("span", 0, e)}
              />
            </label>
            <label>
              <span>
                Outlet Span<small> (m)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="outletSpan"
                value={turbineCascadeValues.span[1]}
                onChange={(e) => handleTurbineArrayChange("span", 1, e)}
              />
            </label>
          </div>

          <div className="accordion_inputs_pair">
            <label>
              <span>
                Inlet Yaw Angle<small> (deg)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="inletAlpha"
                value={turbineCascadeValues.Alpha[0]}
                onChange={(e) => handleTurbineArrayChange("Alpha", 0, e)}
              />
            </label>
            <label>
              <span>
                Outlet Yaw Angle<small> (deg)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="outletAlpha"
                value={turbineCascadeValues.Alpha[1]}
                onChange={(e) => handleTurbineArrayChange("Alpha", 1, e)}
              />
            </label>
          </div>

          <label>
            <span>
              Exit Mach Number <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Ma2"
              value={turbineCascadeValues.Ma2}
              onChange={handleTurbineChange}
            />
          </label>

          <label>
            <span>
              Energy Loss Coeffient <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Yh"
              value={turbineCascadeValues.Yh}
              onChange={handleTurbineChange}
            />
          </label>

          <label>
            <span>
              Inlet Hub to Tip Ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="htr"
              value={turbineCascadeValues.htr}
              onChange={handleTurbineChange}
            />
          </label>

          <label>
            <span>
              Outlet to Inlet Radius Ratio <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="RR"
              value={turbineCascadeValues.RR}
              onChange={handleTurbineChange}
            />
          </label>

          <label>
            <span>
              Inlet and Outlet Pitch Angles <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Beta"
              value={turbineCascadeValues.Beta}
              onChange={handleTurbineChange}
            />
          </label>
        </div>
      )}

      {meanLineType === "axial_turbine" && (
        <div className="accordion_inputs">
          <label>
            <span>
              Mass Flow Rate <small>(kg/s)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="mdot"
              value={axialTurbineValues.mdot}
              onChange={handleAxialChange}
            />
          </label>

          <label>
            <span>
              Root Mean Square Radius <small>(m)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="rrms"
              value={axialTurbineValues.rrms}
              onChange={handleAxialChange}
            />
          </label>

          <label>
            <span>
              Stage Loading Coefficient <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="psi"
              value={axialTurbineValues.psi}
              onChange={handleAxialChange}
            />
          </label>

          <label>
            <span>
              Rotor Inlet Flow Coefficient <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="phi2"
              value={axialTurbineValues.phi2}
              onChange={handleAxialChange}
            />
          </label>

          <label>
            <span>
              Vane Exit Mach Number <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="Ma2"
              value={axialTurbineValues.Ma2}
              onChange={handleAxialChange}
            />
          </label>

          <label>
            <span>
              Rotor Relative Mach Number Factor <small>(-)</small>
              <span className="accordion_input_mandatory"> *</span>
            </span>
            <input
              type="number"
              name="facMa3_rel"
              value={axialTurbineValues.facMa3_rel}
              onChange={handleAxialChange}
            />
          </label>

          <div className="accordion_inputs_pair">
            <label>
              <span>
                Axial Velocity Ratios <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="zeta"
                value={axialTurbineValues.zeta[0]}
                onChange={(e) => handleAxialArrayChange("zeta", 0, e)}
              />
            </label>
            <label>
              <span>
                Axial Velocity Ratios <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="zeta"
                value={axialTurbineValues.zeta[1]}
                onChange={(e) => handleAxialArrayChange("zeta", 1, e)}
              />
            </label>
          </div>

          <div className="accordion_inputs_pair">
            <label>
              <span>
                Entropy Loss Coefficient <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="Ys"
                value={axialTurbineValues.Ys[0]}
                onChange={(e) => handleAxialArrayChange("Ys", 0, e)}
              />
            </label>
            <label>
              <span>
                Entropy Loss Coefficient <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="Ys"
                value={axialTurbineValues.Ys[1]}
                onChange={(e) => handleAxialArrayChange("Ys", 1, e)}
              />
            </label>
          </div>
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
          disabled={
            notSelectMeanLineType ||
            (meanLineType === "turbine_cascade" && isTurbineValuesEmpty) ||
            (meanLineType === "axial_turbine" && isAxialValuesEmpty)
          }
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
