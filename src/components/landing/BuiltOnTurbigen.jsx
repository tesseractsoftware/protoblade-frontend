import { LuGraduationCap } from "react-icons/lu";

export default function BuiltOnTurbigen() {
  return (
    <section className="landing-trust" aria-labelledby="landing-trust-title">
      <div className="landing-trust_icon" aria-hidden="true">
        <LuGraduationCap />
      </div>
      <div className="landing-trust_text">
        <h2 id="landing-trust-title" className="landing-trust_label">
          Built on turbigen
        </h2>
        <p className="landing-trust_statement">
          Protoblade is built on turbigen, developed by James Brind at the
          University of Cambridge's Whittle Laboratory, and was created by a
          former Whittle Laboratory researcher.
        </p>
        <p className="landing-trust_detail">
          turbigen is an open source, solver-agnostic turbomachinery design and
          automated computational fluid dynamics (CFD) framework. There are plans
          to expand Protoblade to other meanline tools. If you have one that you
          wish to include, please{" "}
          <a href="mailto:support@tesseractsoftware.co.uk">get in touch</a>.
        </p>
      </div>
    </section>
  );
}
