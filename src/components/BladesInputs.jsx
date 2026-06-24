export default function BladesInputs({
  setSelectedInputSection,
  numberOfRows,
  blades,
  setBlades,
}) {
  const handleChange = (e, index) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name === "spf") {
      setBlades((prevBlades) => ({
        ...prevBlades,
        [e.target.name]: e.target.value,
      }));
    } else {
      setBlades((prevBlades) => {
        const updatedArray = [...prevBlades[name]];
        updatedArray[index] = value;
        return {
          ...prevBlades,
          [name]: updatedArray,
        };
      });
    }
  };
  return (
    <div>
      {Array.from({ length: numberOfRows }).map((_, index) => (
        <div key={index}>
          <p className="annulus_row_label">Blade Row {index + 1}</p>
          <div className="accordion_inputs">
            <label>
              <span>
                Span fraction to evaluate chords <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="spf"
                value={blades.spf}
                onChange={(e) => handleChange(e, index)}
              />
            </label>
            <label>
              <span>
                Thickness values as a ratio of chord <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="thick"
                value={blades.thick}
                onChange={(e) => handleChange(e, index)}
              />
            </label>
            <label>
              <span>
                Camber angle <small>(-)</small>
                <span className="accordion_input_mandatory"> *</span>
              </span>
              <input
                type="number"
                name="camber"
                value={blades.camber}
                onChange={handleChange}
              />
            </label>
          </div>
        </div>
      ))}
      <div className="accordion_controls">
        <button
          type="button"
          onClick={() => setSelectedInputSection("ANNULUS")}
        >
          Back
        </button>
        <button
          type="button"
          //   disabled={hasEmptyInput}
          //   onClick={() => onClickNext()}
        >
          Review
        </button>
      </div>
    </div>
  );
}
