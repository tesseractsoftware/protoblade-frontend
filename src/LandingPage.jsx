import { FaFan } from "react-icons/fa";
import NavigationBar from "./components/NavigationBar";
import { TbCarFan } from "react-icons/tb";
import { NavLink } from "react-router-dom";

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
                Create, submit and review blade design through a guided workflow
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
      </div>
    </main>
  );
}
