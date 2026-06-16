import { FaCloudUploadAlt, FaDatabase, FaFan } from "react-icons/fa";
import NavigationBar from "./components/NavigationBar";
import { TbCarFan, TbChartBar } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import { FaCirclePlus } from "react-icons/fa6";

export default function LandingPage() {
  return (
    <main>
      <NavigationBar />
      <div className="landing">
        <section className="landing-hero">
          <div className="landing-hero_content">
            <div className="landing-hero_text">
              <p className="landing-hero_label">Protoblade Design Platform</p>
              <h1 className="landing-hero_title">
                Create, submit and review <span className="">blade design</span>{" "}
                through a guided workflow
              </h1>
              <p className="landing-hero_description">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure
                reiciendis ipsam dicta! Eos saepe delectus repellendus molestiae
                voluptates id qui iusto, quam similique explicabo aperiam
                corporis impedit ipsa enim vero quo officiis iure dolore ab?
                Dolorum sed iusto expedita nobis quae sint perspiciatis modi
                itaque.
              </p>
              <div className="landing-hero_actions">
                <NavLink to="/" className="primary_button">
                  Start Designing
                </NavLink>

                <NavLink to="/" className="secondary_button">
                  Resume Previous Design
                </NavLink>
              </div>
            </div>
            <div className="landing-hero_visual">
              <div className="landing-hero_icon_container">
                <TbCarFan className="landing-hero_icon" />
              </div>
            </div>
          </div>
        </section>
        <section className="landing-info_section">
          <div className="landing-info_heading">
            <span className="landing-info_label">Simple process</span>
            <h2 className="landing-info_title">How it works</h2>
            <p className="landing-info_text">
              Create, save, submit, and review your design in a clear
              step-by-step flow.
            </p>
          </div>
          <div className="landing-info_cards">
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <FaCirclePlus />
              </div>
              <h2>Create</h2>
              <p>
                Start a new design and work through inputs step by step.
                Protoblade helps you move from an idea to a complete blade
                design without needing to set everything up manually.
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <FaDatabase />
              </div>
              <h2>Save</h2>
              <p>
                Haven't finished everything in one go? Don't worry, your design
                can be saved so you can return later and continue where you left
                off.
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <FaCloudUploadAlt />
              </div>
              <h2>Submit</h2>
              <p>
                When the design is ready, send it for processing to the turbigen
                backend. Protoblade will handle all of the calculations and
                prepare the results for you .
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <TbChartBar />
              </div>
              <h2>Review</h2>
              <p>
                Track job status and explore computed metrics and blade geometry
                outputs when processing is complete
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
