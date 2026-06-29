export default function SummaryInputs({
  onBack,
  designName,
  numberOfRows,
  inletValues,
  surfaceReynoldsValues,
  meanLineType,
  turbineCascadeValues,
  axialTurbineValues,
  annulusType,
  defaultValues,
  fixedAxialChordValues,
  bladesValues,
  nBladeValues,
}) {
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
    span: "m",
    Alpha: "deg",
    mdot: "kg/s",
    rrms: "m",
    cx_gap: "m",
    cx_row: "m",
  };

  const isEmptyValue = (value) => {
    return value === "" || value === null || value === undefined;
  };

  const toArray = (value) => {
    if (Array.isArray(value)) {
      return value;
    }

    return [value];
  };

  const formatSummaryValue = (value, unit = "") => {
    const values = toArray(value).filter((item) => !isEmptyValue(item));

    if (values.length === 0) {
      return "Not set";
    }

    return values.map((item) => `${item}${unit ? ` ${unit}` : ""}`).join(", ");
  };

  const formatBladeValue = (key, value) => {
    if (key === "spf" || Array.isArray(value)) {
      return formatSummaryValue(value);
    }

    return formatSummaryValue(
      value.split(",").map((item) => Number(item.trim())),
    );
  };

  return (
    <div className="summary">
      <h2>Review your design</h2>
      <p className="summary_intro">
        Check your inputs before submitting the design.
      </p>

      <div className="summary_section">
        <h3 className="summary_section_title">Machine Information</h3>
        <div className="summary_row">
          <span className="summary_label">Design Name</span>
          <span className="summary_value">
            {formatSummaryValue(designName)}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Number of Rows</span>
          <span className="summary_value">
            {formatSummaryValue(numberOfRows)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Inlet</h3>
        <div className="summary_row">
          <span className="summary_label">Total Pressure </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.Po, "Pa")}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Total Temperature </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.To, "K")}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Specific heat constant </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.cp)} Jkg<sup>-1</sup>K<sup>-1</sup>
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Ratio of specific heats</span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.gamma)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Surface Reynolds Number</h3>
        <div className="summary_row">
          <span className="summary_label">Surface Reynolds Number</span>
          <span className="summary_value">
            {formatSummaryValue(surfaceReynoldsValues.re_surf)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Mean</h3>
        <div className="summary_row">
          <span className="summary_label">Mean Line Type</span>
          <span className="summary_value">
            {typeLabels[meanLineType] || formatSummaryValue(meanLineType)}
          </span>
        </div>
        {meanLineType === "turbine_cascade"
          ? Object.entries(turbineCascadeValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {formatSummaryValue(value, units[key])}
                </span>
              </div>
            ))
          : Object.entries(axialTurbineValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {formatSummaryValue(value, units[key])}
                </span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Annulus</h3>
        <div className="summary_row">
          <span className="summary_label">Annulus Type</span>
          <span className="summary_value">
            {typeLabels[annulusType] || formatSummaryValue(annulusType)}
          </span>
        </div>
        {Object.entries(
          annulusType === "default" ? defaultValues : fixedAxialChordValues,
        ).map(([key, values]) => {
          return (
            <div className="summary_row" key={key}>
              <span className="summary_label">{annulusLabels[key]}</span>
              <span className="summary_value">
                {formatSummaryValue(values, units[key])}
              </span>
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
              return (
                <div className="summary_row" key={key}>
                  <span className="summary_label">{key}</span>
                  <span className="summary_value">
                    {formatBladeValue(key, values)}
                  </span>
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
              <span className="summary_value">
                {formatSummaryValue(row.Co)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="accordion_controls">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <button type="button">Submit</button>
      </div>
    </div>
  );
}
