import { useState } from "react";

export default function NBladeInputs({
  setSelectedInputSection,
  nBladeValues,
  setNBladeValues,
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
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSelectedInputSection("SUMMARY");
  }

  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Circulation coefficient <small>(-)</small>
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="co"
            value={nBladeValues.co}
            onChange={handleChange}
          />
        </label>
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
