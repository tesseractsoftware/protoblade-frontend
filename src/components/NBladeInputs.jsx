export default function NBladeInputs({
  setSelectedInputSection,
  nBladeValues,
  setNBladeValues,
  numberOfRows,
}) {
  const handleChange = (e) => {
    setNBladeValues((prevNBladeValue) => ({
      ...prevNBladeValue,
      [e.target.name]: e.target.value,
    }));
  };

  const hasEmptyInput = Object.values(nBladeValues).some(
    (value) => value === "",
  );

  function onClickNext() {
    setSelectedInputSection("SUMMARY");
  }
  console.log(numberOfRows);

  return (
    <div>
      <div className="accordion_inputs">
        {Array.from({ length: numberOfRows }).map((_, index) => {
          return (
            <label>
              <span>
                Circulation coefficient <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="Co"
                value={nBladeValues.Co}
                onChange={handleChange}
              />
            </label>
          );
        })}
      </div>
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
