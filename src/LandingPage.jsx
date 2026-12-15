import "./styles/LandingPage.css";

import NavigationBar from "./components/NavigationBar";
import HoldingFAQ from "./components/HoldingFAQ"; // TEMP (holding page)

import { NavLink } from "react-router-dom";

import { TbCarFan, TbChartBar, TbServer } from "react-icons/tb";
import {
  FiArrowRight, // for the "Launch Protoblade" button (commented out)
  FiDatabase,
  FiGithub,
  FiMail,
  FiPlusCircle,
  FiSave,
  FiUploadCloud,
} from "react-icons/fi";
import { VscSendToRemoteAgent } from "react-icons/vsc";
import { LuBookText } from "react-icons/lu";
import { FaDiscord } from "react-icons/fa";

export default function LandingPage() {
  return (
    <main>
      <NavigationBar />
      <div className="landing">
        <section className="landing-hero">
          <div className="landing-hero_content">
            <div className="landing-hero_text">
              <p className="landing-hero_label">Protoblade: Open Source Turbomachinery Design Platform</p>
              <h1 className="landing-hero_title">
                Go from <span className="">conceptual machine design</span> <br /> to
                3D geometry, faster.
              </h1>
              <p className="landing-hero_description">
                Protoblade keeps your design inputs in one place and drives meanline
                tools for you. Design your machine, submit it and retrieve 1D metrics
                and geometric plots, with no setup or programming knowledge required.
              </p>
              {/* TEMP (holding page): until launch, the primary action is the
                  mailing list. At launch, swap in the "Launch Protoblade" button
                  below as the primary and make the mailing list secondary. */}
              <div className="landing-hero_actions">
                {/* <NavLink to="/design" className="primary_button">
                  Launch Protoblade
                  <FiArrowRight aria-hidden="true" />
                </NavLink> */}
                <a
                  href="https://buttondown.com/protoblade"
                  className="primary_button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiMail aria-hidden="true" />
                  Join the mailing list
                </a>
                <a
                  href="https://github.com/tesseractsoftware/protoblade-frontend"
                  className="secondary_button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub aria-hidden="true" />
                  View on GitHub
                </a>
                <a
                  href="https://discord.gg/QEgWEDrM5"
                  className="secondary_button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaDiscord aria-hidden="true" />
                  Join our Discord
                </a>
              </div>
              {/* TEMP (holding page): hidden until launch
              <div className="landing-hero_actions">
                <NavLink to="/design" className="primary_button">
                  Start Designing
                </NavLink>

                <NavLink to="/jobs" className="secondary_button">
                  View your Jobs
                </NavLink>
              </div>
              */}
            </div>
            <div className="landing-hero_visual">
              <div className="landing-hero_icon_container">
                <TbCarFan className="landing-hero_icon" />
              </div>
            </div>
          </div>
        </section>
        {/*<section className="landing-info_section">*/}
        {/*  <div className="landing-info_heading">*/}
        {/*    <span className="landing-info_label">Simple process</span>*/}
        {/*    <h2 className="landing-info_title">How it works</h2>*/}
        {/*    <p className="landing-info_text">*/}
        {/*      Create, save, submit, and review your design in a clear*/}
        {/*      step-by-step flow.*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*  <div className="landing-info_cards">*/}
        {/*    <div className="landing-info_card">*/}
        {/*      <div className="landing-info_card_icon">*/}
        {/*        <FiPlusCircle />*/}
        {/*      </div>*/}
        {/*      <h2>Create</h2>*/}
        {/*      <p>*/}
        {/*        Start a new design and work through inputs step by step.*/}
        {/*        Protoblade helps you move from an idea to a complete blade*/}
        {/*        design.*/}
        {/*      </p>*/}
        {/*    </div>*/}
        {/*    <div className="landing-info_card">*/}
        {/*      <div className="landing-info_card_icon">*/}
        {/*        <FiDatabase />*/}
        {/*      </div>*/}
        {/*      <h2>Save</h2>*/}
        {/*      <p>*/}
        {/*        Haven't finished everything in one go? Don't worry, your design*/}
        {/*        can be saved so you can return later and continue where you left*/}
        {/*        off.*/}
        {/*      </p>*/}
        {/*    </div>*/}
        {/*    <div className="landing-info_card">*/}
        {/*      <div className="landing-info_card_icon">*/}
        {/*        <FiUploadCloud />*/}
        {/*      </div>*/}
        {/*      <h2>Submit</h2>*/}
        {/*      <p>*/}
        {/*        When the design is ready, click submit. Protoblade will handle*/}
        {/*        all of the calculations and prepare the results for you .*/}
        {/*      </p>*/}
        {/*    </div>*/}
        {/*    <div className="landing-info_card">*/}
        {/*      <div className="landing-info_card_icon">*/}
        {/*        <TbChartBar />*/}
        {/*      </div>*/}
        {/*      <h2>Review</h2>*/}
        {/*      <p>*/}
        {/*        Track job status and explore computed metrics and blade geometry*/}
        {/*        outputs when processing is complete*/}
        {/*      </p>*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*</section>*/}
        {/* TEMP (holding page): hidden until launch
        <section className="landing-info_section">
          <div className="landing-info_heading">
            <span className="landing-info_label">Under the Hood</span>
            <h2 className="landing-info_title">What Powers Protoblade</h2>
            <p className="landing-info_text">
              Powered by heavy computing software produced for specifically
              creating fans.
            </p>
          </div>
          <div className="landing-info_cards">
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <FiSave />
              </div>
              <h2>Design Persistence</h2>
              <p>
                Incomplete design can be saved and stored via the backend API.
                Each design has a view key and edit key so you can return
                without needing an account.
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <VscSendToRemoteAgent />
              </div>
              <h2>Job Submission</h2>
              <p>
                Submitting a design sends a compute job to the turbigen backend.
                The job Id is stored locally so you can track it across
                sessions.
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <TbServer />
              </div>
              <h2>Status Updates</h2>
              <p>
                The website requests the backend for live status updates while
                the page is open.
              </p>
            </div>
            <div className="landing-info_card">
              <div className="landing-info_card_icon">
                <TbChartBar />
              </div>
              <h2>Result Retrieval</h2>
              <p>
                Once complete, stage x-r plot, blades x-rtheta plots and 2D
                metrics are fetched and displayed. Data can be exported for use
                in CAD tools.
              </p>
            </div>
          </div>
        </section>
        */}
        {/* TEMP (holding page): FAQ, remove when MVP launches */}
        <HoldingFAQ />
        {/* TEMP (holding page): hidden until launch
        <section className="landing-nomenclature">
          <div className="landing-nomenclature_icon_text">
            <div className="landing-nomenclature_icon">
              <LuBookText />
            </div>
            <div className="landing_nomenclature_text">
              <h2>New to blade design terminology?</h2>
              <p>
                The nomenclature page explores the symbols, concepts used
                throughout the design workflow with annotated diagrams for
                reference
              </p>
            </div>
          </div>
          <button className="landing-nomenclature_button">
            View Nomenclature
          </button>
        </section>
        */}
      </div>
    </main>
  );
}
