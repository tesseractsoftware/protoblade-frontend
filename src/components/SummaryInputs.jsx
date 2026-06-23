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
  nBladeValues,
}) {
  const displayValue = (value) => {
    if (
      value === "" ||
      value === null ||
      value === undefined ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return "Not set";
    }

    if (Array.isArray(value)) {
      return value.join(", ");
    }

    return value;
  };

  const meanLabels = {
    span: "Span",
    Alpha: "Inlet and Outlet Yaw angles",
    ma2: "Exit Mach Number",
    Yh: "Energy Loss Coefficient",
    htr: "Inlet Hub To Tip Ratio",
    RR: "Outlet to Inlet Radius Ratio",
    Beta: "Inlet and Outlet Pitch Angles",
    mdot: "Mass flow rate",
    rrms: "Root mean square radius",
    psi: "Stage loading coefficient",
    phi2: "Rotor inlet flow coefficient",
    Ma2: "Vane exit Mach number",
    facMa3_rel: "Rotor relative Mach number factor",
    zeta: "Axial velocity ratios",
    Ys: "Entropy loss coefficient",
  };

  const annulusLabels = {
    AR_gap: "Meridional chord aspect ratio",
    AR_chord: "Span to meridional chord aspect ratio",
    cx_gap: "Axial gap",
    cx_row: "Axial chord",
  };

  const typeLabels = {
    turbine_cascade: "Turbine Cascade",
    axial_turbine: "Axial Turbine",
    default: "Default",
    fixed_axial_chord: "Fixed Axial Chord",
  };

  console.log(fixedAxialChordValues);

  return (
    <div className="summary">
      <h2>Review your design</h2>
      <p className="summary_intro">
        Check your inputs before submitting the design.
      </p>

      <div className="summary_section">
        <h3 className="summary_section_title">Inlet</h3>
        <div className="summary_row">
          <span className="summary_label">Total Pressure</span>
          <span className="summary_value">{displayValue(inletValues.po)}</span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Total Temperature</span>
          <span className="summary_value">{displayValue(inletValues.to)}</span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Specific heat constant</span>
          <span className="summary_value">{displayValue(inletValues.cp)}</span>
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
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))
          : Object.entries(axialTurbineValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Annulus</h3>
        <div className="summary_row">
          <span className="summary_label">Annulus Type</span>
          <span className="summary_value">
            {typeLabels[meanLineType] || displayValue(annulusType)}
          </span>
        </div>
        {annulusType === "default"
          ? Object.entries(defaultValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{annulusLabels[key]}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))
          : Object.entries(fixedAxialChordValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{annulusLabels[key]}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Blades</h3>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">N Blades</h3>
        <div className="summary_row">
          <span className="summary_label">Circulation coefficient</span>
          <span className="summary_value">{displayValue(nBladeValues.Co)}</span>
        </div>
      </div>
    </div>
  );
}
