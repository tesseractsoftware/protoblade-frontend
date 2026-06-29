import { useState } from "react";
import { FiInfo } from "react-icons/fi";

export default function MeanInputs({
  setSelectedInputSection,
  meanLineType,
  setMeanLineType,
  turbineCascadeValues,
  setTurbineCascadeValues,
  axialTurbineValues,
  setAxialTurbineValues,
  saveDesignDraft,
}) {
  const [info, setInfo] = useState("");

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
    turbineCascadeValues.htr === "";

  const isAxialValuesEmpty =
    axialTurbineValues.mdot === "" ||
    axialTurbineValues.rrms === "" ||
    axialTurbineValues.psi === "" ||
    axialTurbineValues.phi2 === "" ||
    axialTurbineValues.Ma2 === "" ||
    axialTurbineValues.fac_Ma3_rel === "" ||
    axialTurbineValues.zeta.every((value) => value === "") ||
    axialTurbineValues.Ys.every((value) => value === "");

  function onClickNext() {
    saveDesignDraft();
    setSelectedInputSection("ANNULUS");
  }

  return (
    <div>
      <div className="accordion_select_wrapper">
        <label>
          <span>
            Select Mean Line Type
            <span className="accordion_input_mandatory"> *</span>
            <span
              className="accordion_inputs_info_icon"
              onClick={(e) => {
                e.stopPropagation();
                setInfo((prevInfo) =>
                  prevInfo === "meanLineType" ? "" : "meanLineType",
                );
              }}
            >
              <FiInfo />
            </span>
          </span>
          {info === "meanLineType" && (
            <div className="accordion_inputs_info">
              <div className="accordion_inputs_info_title">
                <FiInfo />
                <span>Info</span>
              </div>
              <p>
                Here were define the type of  machine. 
                A Turbine Cascade features a single stationary blade row. 
                An Axial Turbine represents a turbine stage where the bulk flow is parallel to the axis.
              </p>
            </div>
          )}
          <select
            name="meanLineType"
            value={meanLineType}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "span1" ? "" : "span1",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "span1" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Span is the blade height between hub and tip.</p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "span2" ? "" : "span2",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "span2" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Span is the blade height between hub and tip.</p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "inletYawAngle" ? "" : "inletYawAngle",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "inletYawAngle" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    Yaw angle ( angle between the flow direction and the meridional direction) at the row inlet.
                  </p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "outletYawAngle" ? "" : "outletYawAngle",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "outletYawAngle" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>
                    Yaw angle ( angle between the flow direction and the meridional direction) at the row exit.
                  </p>
                </div>
              )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "exitMachNumber" ? "" : "exitMachNumber",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "exitMachNumber" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>
                  Exit Mach number. 
                </p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "energyLossCoefficient"
                      ? ""
                      : "energyLossCoefficient",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "energyLossCoefficient" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>Energy loss coefficient for the row. </p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "inletHubtoTipRatio"
                      ? ""
                      : "inletHubtoTipRatio",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "inletHubtoTipRatio" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>This is hub radius divided by tip radius.</p>
              </div>
            )}
            <input
              type="number"
              name="htr"
              value={turbineCascadeValues.htr}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "massFlowRate" ? "" : "massFlowRate",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "massFlowRate" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>Mass flow rate through the machine.</p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "rootMeanSquareRadius"
                      ? ""
                      : "rootMeanSquareRadius",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "rootMeanSquareRadius" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>
                  This represents the mean radius used for the stage.
                </p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "stageLoadingCoefficent"
                      ? ""
                      : "stageLoadingCoefficent",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "stageLoadingCoefficent" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>
                  Non-dimensional parameter to quantify work transfer in the stage.
                </p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "rotorInletFlowCoefficient"
                      ? ""
                      : "rotorInletFlowCoefficient",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "rotorInletFlowCoefficient" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>Non-dimensional flow coefficient at the rotor inlet.</p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "vaneExitMachNumber"
                      ? ""
                      : "vaneExitMachNumber",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "vaneExitMachNumber" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>
                  Vane Exit Mach number 
                </p>
              </div>
            )}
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
              <span
                className="accordion_inputs_info_icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setInfo((prevInfo) =>
                    prevInfo === "rotorRelativeMachNumber"
                      ? ""
                      : "rotorRelativeMachNumber",
                  );
                }}
              >
                <FiInfo />
              </span>
            </span>
            {info === "rotorRelativeMachNumber" && (
              <div className="accordion_inputs_info">
                <div className="accordion_inputs_info_title">
                  <FiInfo />
                  <span>Info</span>
                </div>
                <p>Rotor exit relative Mach number as a fraction of stator exit Mach Number .</p>
              </div>
            )}
            <input
              type="number"
              name="fac_Ma3_rel"
              value={axialTurbineValues.fac_Ma3_rel}
              onChange={handleAxialChange}
            />
          </label>

          <div className="accordion_inputs_pair">
            <label>
              <span>
                Axial Velocity Ratios <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "axialVelocityRatios1"
                        ? ""
                        : "axialVelocityRatios1",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "axialVelocityRatios1" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Axial velocity from inlet to outlet of blade row.</p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "axialVelocityRatios2"
                        ? ""
                        : "axialVelocityRatios2",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "axialVelocityRatios2" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Axial velocity from inlet to outlet of blade row.</p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "entropyLossCoefficient1"
                        ? ""
                        : "entropyLossCoefficient1",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "entropyLossCoefficient1" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Entropy increase through blade row .</p>
                </div>
              )}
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
                <span
                  className="accordion_inputs_info_icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInfo((prevInfo) =>
                      prevInfo === "entropyLossCoefficient2"
                        ? ""
                        : "entropyLossCoefficient2",
                    );
                  }}
                >
                  <FiInfo />
                </span>
              </span>
              {info === "entropyLossCoefficient2" && (
                <div className="accordion_inputs_info">
                  <div className="accordion_inputs_info_title">
                    <FiInfo />
                    <span>Info</span>
                  </div>
                  <p>Entropy increase through blade row .</p>
                </div>
              )}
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
          onClick={() => onClickNext()}
        >
          Next
        </button>
      </div>
    </div>
  );
}
