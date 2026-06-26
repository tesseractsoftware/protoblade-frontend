import { useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function NumberOfRowsInputs({
  setSelectedInputSection,
  designName,
  setDesignName,
  numberOfRows,
  setNumberOfRows,
  saveDesignDraft,
}) {
  const [errors, setErrors] = useState({});

  const handleNameChange = (e) => {
    setErrors({});
    setDesignName(e.target.value);
  };

  const handleRowsChange = (e) => {
    setErrors({});

    const value = e.target.value;

    if (value === "") {
      setNumberOfRows("");
      return;
    }

    if (!/^\d+$/.test(value)) {
      return;
    }

    if (Number(value) > 10) {
      return;
    }

    setNumberOfRows(value);
  };

  const hasEmptyInput = numberOfRows === "" || designName === "";
  const hasErrors = Object.keys(errors).length > 0;

  function validateInputs() {
    let validationErrors = {};

    const trimmedDesignName = designName.trim();

    if (trimmedDesignName.length === 0) {
      validationErrors.designName = "Design name is required";
    }

    if (trimmedDesignName.length > 50) {
      validationErrors.designName =
        "Design name cannot be longer than 50 characters";
    }

    if (Number(numberOfRows) < 0) {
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
    saveDesignDraft();
    setSelectedInputSection("INLET");
  }
  return (
    <div>
      <div className="accordion_inputs">
        <label>
          <span>
            Enter the name of your design
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="text"
            name="designName"
            value={designName}
            onChange={handleNameChange}
          />
        </label>
        <label>
          <span>
            Enter number of rows
            <span className="accordion_input_mandatory"> *</span>
          </span>
          <input
            type="number"
            name="numberOfRows"
            value={numberOfRows}
            onChange={handleRowsChange}
            min="0"
            max="10"
          />
        </label>
      </div>
      {Object.keys(errors).length > 0 && (
        <div className="accordion_error_box">
          <div className="accordion_error_box_title">
            <MdOutlineErrorOutline />
            <span>Please fix the following errors:</span>
          </div>

          <ul>
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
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
