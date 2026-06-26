export default function NBladeInputs({
  setSelectedInputSection,
  nBladeValues,
  setNBladeValues,
  saveDesignDraft,
}) {
  const handleChange = (e, rowIndex) => {
    const name = e.target.name;
    const value = e.target.value;
    setNBladeValues((prevNBladeValues) =>
      prevNBladeValues.map((row, i) =>
        i === rowIndex ? { ...row, [name]: value } : row,
      ),
    );
  };

  const hasEmptyInput = Object.values(nBladeValues).some(
    (value) => value === "",
  );

  function onClickNext() {
    saveDesignDraft();
    setSelectedInputSection("SUMMARY");
  }

  return (
    <div>
      {nBladeValues.map((nBlade, index) => {
        return (
          <div key={index}>
            <p className="annulus_row_label">Blade Row {index + 1}</p>
            <div className="accordion_inputs">
              <label>
                <span>
                  Circulation coefficient <small>(-)</small>
                  <span className="accordion_input_mandatory"> *</span>
                </span>
                <input
                  type="number"
                  name="Co"
                  value={nBlade.Co}
                  onChange={(e) => handleChange(e, index)}
                />
              </label>
            </div>
          </div>
        );
      })}
      <div className="accordion_controls">
        <button
          type="button"
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Back
        </button>
        <button
          type="button"
          disabled={hasEmptyInput}
          onClick={() => onClickNext()}
        >
          Review
        </button>
      </div>
    </div>
  );
}
