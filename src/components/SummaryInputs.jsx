export default function SummaryInputs({
  // setSelectedInputSection,
  inletValues,
  surfaceReynoldsValues,
  meanLineType,
  turbineCascadeValues,
  axialTurbineValues,
  annulusType,
  // numberOfRows,
  defaultValues,
  fixedAxialChordValues,
  bladesValues,
  nBladeValues,
}) {
  const displayValue = (value) => {
    if (value === "" || value === null || value === undefined) {
      return "Not set";
    }

    if (Array.isArray(value)) {
      const filledArray = value.filter((item) => item !== "");

      if (filledArray.length === 0) {
        return "Not set";
      }
      return filledArray.join(", ");
    }

    return value;
  };

  const meanLabels = {
    span: "Inlet and Outlet Spans",
    Alpha: "Inlet and Outlet Yaw angles",
    ma2: "Exit Mach Number",
    Yh: "Energy Loss Coefficient",
    htr: "Inlet Hub To Tip Ratio",
    mdot: "Mass Flow Rate",
    rrms: "Root Mean Square Radius",
    psi: "Stage Loading Coefficient",
    phi2: "Rotor Inlet Flow Coefficient",
    Ma2: "Vane Exit Mach Number",
    fac_Ma3_rel: "Rotor Relative Mach Number Factor",
    zeta: "Axial Velocity Ratios",
    Ys: "Entropy Loss Coefficient",
  };

  const annulusLabels = {
    AR_gap: "Meridional Chord Aspect Ratio",
    AR_chord: "Span to Meridional Chord Aspect Ratio",
    cx_gap: "Axial Gap",
    cx_row: "Axial Chord",
  };

  const typeLabels = {
    turbine_cascade: "Turbine Cascade",
    axial_turbine: "Axial Turbine",
    default: "Default",
    fixed_axial_chord: "Fixed Axial Chord",
  };

  const units = {
    span: "m ",
    Alpha: "deg ",
    mdot: "kg/s ",
    rrms: "m ",
    cx_gap: "m ",
    cx_row: "m ",
  };

  const displayWithUnit = (value, unit) => {
    if (Array.isArray(value)) {
      return value
        .map((item) => `${displayValue(item)}${unit ? `${unit}` : ""}`)
        .join(", ");
    }
    return `${displayValue(value)}${unit ? `${unit}` : ""}`;
  };

  return (
    <div className="summary">
      <h2>Review your design</h2>
      <p className="summary_intro">
        Check your inputs before submitting the design.
      </p>

      <div className="summary_section">
        <h3 className="summary_section_title">Inlet</h3>
        <div className="summary_row">
          <span className="summary_label">Total Pressure </span>
          <span className="summary_value">
            {displayValue(inletValues.Po)}
            <small>Pa</small>
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Total Temperature </span>
          <span className="summary_value">
            {displayValue(inletValues.To)}
            <small>K</small>
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Specific heat constant </span>
          <span className="summary_value">
            {displayValue(inletValues.cp)}
            <small>
              Jkg<sup>-1</sup>K<sup>-1</sup>
            </small>
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Ratio of specific heats</span>
          <span className="summary_value">
            {displayValue(inletValues.gamma)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Surface Reynolds Number</h3>
        <div className="summary_row">
          <span className="summary_label">Surface Reynolds Number</span>
          <span className="summary_value">
            {displayValue(surfaceReynoldsValues.re_surf)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Mean</h3>
        <div className="summary_row">
          <span className="summary_label">Mean Line Type</span>
          <span className="summary_value">
            {typeLabels[meanLineType] || displayValue(meanLineType)}
          </span>
        </div>
        {meanLineType === "turbine_cascade"
          ? Object.entries(turbineCascadeValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {displayWithUnit(value, units[key])}
                </span>
              </div>
            ))
          : Object.entries(axialTurbineValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {displayWithUnit(value, units[key])}
                </span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Annulus</h3>
        <div className="summary_row">
          <span className="summary_label">Annulus Type</span>
          <span className="summary_value">
            {typeLabels[annulusType] || displayValue(annulusType)}
          </span>
        </div>
        {Object.entries(
          annulusType === "default" ? defaultValues : fixedAxialChordValues,
        ).map(([key, values]) => {
          const valuesArray = Array.isArray(values) ? values : [values];

          return (
            <div className="summary_row" key={key}>
              <span className="summary_label">{annulusLabels[key]}</span>

              <div className="summary_values_list">
                {valuesArray.length === 0 ? (
                  <span className="summary_value">Not set</span>
                ) : (
                  valuesArray.map((item, index) => (
                    <span className="summary_value" key={index}>
                      {displayWithUnit(value, units[key])}
                    </span>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Blades</h3>

        {bladesValues.map((blade, index) => (
          <div key={index}>
            <span className="summary_blade_row_title">
              Blade Row {index + 1}
            </span>
            {Object.entries(blade).map(([key, values]) => {
              let valuesArray;
              if (key !== "spf") {
                valuesArray = Array.isArray(values)
                  ? values
                  : values.split(",").map((value) => Number(value.trim()));
              } else {
                valuesArray = [values];
              }
              return (
                <div className="summary_row" key={key}>
                  <span className="summary_label">{key}</span>
                  <div className="summary_values_list">
                    {valuesArray.length === 0 ? (
                      <span className="summary_value">Not set</span>
                    ) : (
                      valuesArray.map((item, index) => (
                        <span className="summary_value" key={index}>
                          {displayValue(item)}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">N Blades</h3>

        {nBladeValues.map((row, index) => (
          <div key={index}>
            <span className="summary_blade_row_title">
              Blade Row {index + 1}
            </span>

            <div className="summary_row">
              <span className="summary_label">Circulation Coefficient</span>
              <span className="summary_value">{displayValue(row.Co)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
