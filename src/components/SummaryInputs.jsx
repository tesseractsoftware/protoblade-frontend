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
    </div>
  );
}
