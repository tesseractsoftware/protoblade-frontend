import NavigationBar from "./components/NavigationBar";
import "./styles/AboutUs.css";

export default function AboutUs() {
  return (
    <main>
      <NavigationBar />
      <div className="aboutus_section">
        <div className="aboutus_first">
          <img
            src="white_logo_cropped.png"
            alt="logo"
            className="aboutus_img"
          />
          <h2>
            Turn your blade idea into a design with real calculated values
          </h2>
        </div>
        <div className="aboutus_white">
          <h3>What is Protoblade</h3>
          <p>
            Protoblade makes it simple to go from a initial blade concept to a
            fully complete design. By providing an intuitive interface to the
            turbigen solver, Protoblade steamlines design workflow, allowing you
            to create, refine, and evaluate blade geometries. Protoblade uses
            the turbigen solver to compute values against the design so that you
            can tweak and build the best design that you require.
          </p>
        </div>
        <div className="aboutus_colour">
          <h3>How it works?</h3>
          <p>
            Protoblade is a web based blade design platform that enable
            engineers and researchers to create turbomachinery blade designs.
            The application manages the entire workflow, from defining design
            parameters to submitting the design and reviewing calculated
            results. Protoblade provides a simple easy to use interface.
          </p>
        </div>
        <div className="aboutus_white">
          <h3>Why Protoblade?</h3>
          <p>
            Protoblade is designed to simplify blade design creation,
            simulation, and result analysis together in once place. Automatic
            saving protects your progress. There is integrated job tracking that
            keeps you informed as calculations are performed in the background.
            Results are then presented through clear tables and visualisations,
            making it easy to understand the performance of your design and
            identify opportunities for improvement.
          </p>
        </div>
      </div>
    </main>
  );
}
