import { useState } from "react";

export default function NumberOfRowsInputs({
  setSelectedInputSection,
  numberOfRows,
  setNumberOfRows,
}) {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setErrors({});
    setNumberOfRows(e.target.value);
  };

  const hasEmptyInput = numberOfRows === "";
  const hasErrors = Object.keys(errors).length > 0;

  function validateInputs() {
    let validationErrors = {};
    if (numberOfRows < 0) {
      validationErrors.numberOfRows = "Number of rows cannot be less than 0";
    }

    return validationErrors;
  }

  function onClickNext() {
    const validationErrors = validateInputs();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSelectedInputSection("INLET");
  }
  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Enter number of rows
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="numberOfRows"
            value={numberOfRows}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="accordion_controls">
        <button type="button" disabled>
          Back
        </button>
        <button
          type="button"
          disabled={hasEmptyInput || hasErrors}
          onClick={() => onClickNext()}
        >
          Next
        </button>
      </div>
    </div>
  );
}
