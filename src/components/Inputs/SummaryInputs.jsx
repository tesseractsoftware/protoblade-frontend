import { useState } from "react";
import { createDesign, submitDesignJob } from "../../api/protobladeAPI";
import {
  annulusLabels,
  meanLabels,
  typeLabels,
  units,
} from "../../data/summaryLabels";

export default function SummaryInputs({
  onBack,
  designName,
  numberOfRows,
  inletValues,
  surfaceReynoldsValues,
  meanLineType,
  turbineCascadeValues,
  axialTurbineValues,
  annulusType,
  defaultValues,
  fixedAxialChordValues,
  bladesValues,
  nBladeValues,
}) {
  const isEmptyValue = (value) => {
    return value === "" || value === null || value === undefined;
  };

  const toArray = (value) => {
    if (Array.isArray(value)) {
      return value;
    }

    return [value];
  };

  const formatSummaryValue = (value, unit = "") => {
    const values = toArray(value).filter((item) => !isEmptyValue(item));

    if (values.length === 0) {
      return "Not set";
    }

    return values.map((item) => `${item}${unit ? ` ${unit}` : ""}`).join(", ");
  };

  const formatBladeValue = (key, value) => {
    if (key === "spf" || Array.isArray(value)) {
      return formatSummaryValue(value);
    }

    return formatSummaryValue(
      value.split(",").map((item) => Number(item.trim())),
    );
  };

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const ttlHours = 24;

  const handleSubmit = async () => {
    console.log("Submit clicked");
    setLoading(true);
    setError("");
    try {
      const created = await createDesign({
        name: designName.trim(),
        ttlHours: Number(ttlHours),
      });

      console.log("Created design:", created);

      localStorage.setItem(
        "protoblade-created-design",
        JSON.stringify({
          designId: created.design_id,
          editKey: created.edit_key,
          viewKey: created.view_key,
          expiresAt: created.expires_at,
        }),
      );

      console.log(
        "Design created and saved to localStorage. Design id is " +
          created.design_id,
      );

      const selectedMeanLine =
        meanLineType === "turbine_cascade"
          ? {
              type: "turbine_cascade",
              span: turbineCascadeValues.span,
              Alpha: turbineCascadeValues.Alpha,
              Ma2: turbineCascadeValues.Ma2,
              Yh: turbineCascadeValues.Yh,
              htr: turbineCascadeValues.htr,
            }
          : {
              type: "axial_turbine",
              mdot: axialTurbineValues.mdot,
              rrms: axialTurbineValues.rrms,
              psi: axialTurbineValues.psi,
              phi2: axialTurbineValues.phi2,
              Ma2: axialTurbineValues.Ma2,
              facMa3_rel: axialTurbineValues.facMa3_rel,
              zeta: axialTurbineValues.zeta,
              Ys: axialTurbineValues.Ys,
            };

      const selectedAnnulus =
        annulusType === "default"
          ? {
              AR_gap: defaultValues.AR_gap,
              AR_chord: defaultValues.AR_chord,
            }
          : {
              cx_gap: fixedAxialChordValues.cx_gap,
              cx_row: fixedAxialChordValues.cx_row,
            };

      const blades = bladesValues.map((blade) => {
        return {
          spf: Number(blade.spf),
          thick: blade.thick.split(",").map((value) => Number(value.trim())),
          camber: blade.camber.split(",").map((value) => Number(value.trim())),
        };
      });

      const job = await submitDesignJob({
        designId: created.design_id,
        key: created.edit_key,
        payload: {
          inlet: {
            Po: inletValues.Po,
            To: inletValues.To,
            cp: inletValues.cp,
            gamma: inletValues.gamma,
          },
          Re_surf: surfaceReynoldsValues.Re_surf,
          mean_line: selectedMeanLine,
          annulus: selectedAnnulus,
          blades: blades,
          mesh: {
            type: "h",
            AR_cusp: 2.0,
            ni_cusp: 5,
            yplus: 30.0,
            resolution_factor: 0.5,
          },
          nblade: nBladeValues,
          solver: {
            type: "ember",
            n_step: 2000,
            n_step_avg: 500,
          },
          post_process: [
            {
              type: "sections",
            },
            {
              type: "contour",
              coord: "spf",
              value: 0.5,
              variable: "Ma_rel",
            },
          ],
        },
      });

      console.log("Job return:" + job);
      const nextJobId = job.job_id || job.id;
    } catch (err) {
      console.error("Submit failed:", err);
      setError(err.message || "Failed to create design.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summary">
      <h2>Review your design</h2>
      <p className="summary_intro">
        Check your inputs before submitting the design.
      </p>

      <div className="summary_section">
        <h3 className="summary_section_title">Machine Information</h3>
        <div className="summary_row">
          <span className="summary_label">Design Name</span>
          <span className="summary_value">
            {formatSummaryValue(designName)}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Number of Rows</span>
          <span className="summary_value">
            {formatSummaryValue(numberOfRows)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Inlet</h3>
        <div className="summary_row">
          <span className="summary_label">Total Pressure </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.Po, "Pa")}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Total Temperature </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.To, "K")}
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Specific heat constant </span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.cp)} Jkg<sup>-1</sup>K<sup>-1</sup>
          </span>
        </div>
        <div className="summary_row">
          <span className="summary_label">Ratio of specific heats</span>
          <span className="summary_value">
            {formatSummaryValue(inletValues.gamma)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Surface Reynolds Number</h3>
        <div className="summary_row">
          <span className="summary_label">Surface Reynolds Number</span>
          <span className="summary_value">
            {formatSummaryValue(surfaceReynoldsValues.re_surf)}
          </span>
        </div>
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Mean</h3>
        <div className="summary_row">
          <span className="summary_label">Mean Line Type</span>
          <span className="summary_value">
            {typeLabels[meanLineType] || formatSummaryValue(meanLineType)}
          </span>
        </div>
        {meanLineType === "turbine_cascade"
          ? Object.entries(turbineCascadeValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {formatSummaryValue(value, units[key])}
                </span>
              </div>
            ))
          : Object.entries(axialTurbineValues).map(([key, value]) => (
              <div className="summary_row" key={key}>
                <span className="summary_label">{meanLabels[key]}</span>
                <span className="summary_value">
                  {formatSummaryValue(value, units[key])}
                </span>
              </div>
            ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Annulus</h3>
        <div className="summary_row">
          <span className="summary_label">Annulus Type</span>
          <span className="summary_value">
            {typeLabels[annulusType] || formatSummaryValue(annulusType)}
          </span>
        </div>
        {Object.entries(
          annulusType === "default" ? defaultValues : fixedAxialChordValues,
        ).map(([key, values]) => {
          return (
            <div className="summary_row" key={key}>
              <span className="summary_label">{annulusLabels[key]}</span>
              <span className="summary_value">
                {formatSummaryValue(values, units[key])}
              </span>
            </div>
          );
        })}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">Blades</h3>

        {bladesValues.map((blade, index) => (
          <div key={index}>
            <span className="summary_blade_row_title">
              Blade Row {index + 1}
            </span>
            {Object.entries(blade).map(([key, values]) => {
              return (
                <div className="summary_row" key={key}>
                  <span className="summary_label">{key}</span>
                  <span className="summary_value">
                    {formatBladeValue(key, values)}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="summary_section">
        <h3 className="summary_section_title">N Blades</h3>

        {nBladeValues.map((row, index) => (
          <div key={index}>
            <span className="summary_blade_row_title">
              Blade Row {index + 1}
            </span>

            <div className="summary_row">
              <span className="summary_label">Circulation Coefficient</span>
              <span className="summary_value">
                {formatSummaryValue(row.Co)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="accordion_controls">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <button type="button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      {error && <div>error</div>}
    </div>
  );
}
