import { FiEdit3, FiUploadCloud } from "react-icons/fi";
import { TbChartBar } from "react-icons/tb";

const steps = [
  {
    icon: FiEdit3,
    title: "Design",
    text: "Design a turbomachine in Protoblade's web user interface. It requires no programming knowledge and can run on any machine with a web browser.",
  },
  {
    icon: FiUploadCloud,
    title: "Submit",
    text: "Once you're happy with a design, submit it to the Protoblade servers, where the meanline calculation is run. If the selected tool supports it, a full 3D CFD solution can be run too.",
  },
  {
    icon: TbChartBar,
    title: "Results and CAD",
    text: "Results are relayed in graphical form, including velocity triangles, endwall geometry, blade geometry and fluid properties for each row. CAD geometries for further CFD and FEA analysis can be downloaded.",
  },
];

export default function HowItWorks() {
  return (
    <section className="landing-info_section" aria-labelledby="how-it-works-title">
      <div className="landing-info_heading">
        <span className="landing-info_label">How it works</span>
        <h2 id="how-it-works-title" className="landing-info_title">
          From design to CAD in three steps
        </h2>
      </div>
      <ol className="landing-info_cards landing-steps">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="landing-info_card landing-step">
            <div className="landing-step_header">
              <div className="landing-info_card_icon" aria-hidden="true">
                <Icon />
              </div>
              <span className="landing-step_number" aria-hidden="true">
                {index + 1}
              </span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
