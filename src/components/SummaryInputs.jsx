export default function SummaryInputs({
  setSelectedInputSection,
  inletValues,
  surfaceReynoldsValues,
  meanLineType,
  turbineCascadeValues,
  axialTurbineValues,
  annulusType,
  numberOfRows,
  defaultValues,
  fixedAxialChordValues,
  nBladeValues,
}) {
  const displayValue = (value) => {
    if (value === "" || value === null || value === undefined) {
      return "Not set";
    }

    return value;
  };

  console.log("Turbine Cascade:" + meanLineType);
  console.log(turbineCascadeValues);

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
            {displayValue(meanLineType.meanLineType)}
          </span>
        </div>
        {meanLineType.meanLineType === "turbine_cascade"
          ? Object.entries(turbineCascadeValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{key}</span>
                <span className="summary_value">{displayValue(value)}</span>
              </div>
            ))
          : ""}
      </div>
    </div>
  );
}
