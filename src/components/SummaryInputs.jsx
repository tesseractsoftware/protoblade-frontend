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

    if (value === "turbine_cascade") {
      value = "Turbine Cascade";
    } else if (value === "axial_turbine") {
      value = "Axial Turbine";
    }

    return value;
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
          <span className="summary_value">{displayValue(meanLineType)}</span>
        </div>
        {meanLineType === "turbine_cascade"
          ? Object.entries(turbineCascadeValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{key}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))
          : Object.entries(axialTurbineValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{key}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Annulus</h3>
        <div className="summary_row">
          <span className="summary_label">Annulus Type</span>
          <span className="summary_value"> {displayValue(annulusType)} </span>
        </div>
        {annulusType === "default"
          ? Object.entries(defaultValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{key}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))
          : Object.entries(fixedAxialChordValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{key}</span>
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
