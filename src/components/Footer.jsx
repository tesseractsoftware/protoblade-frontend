import { FaArrowUp, FaDiscord, FaLinkedin } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { MdMail } from "react-icons/md";
import { Link, NavLink } from "react-router-dom";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <footer>
      <div className="footer_main">
        <div className="footer_brand">
          <NavLink to="/" className="footer_logo_link">
            <img
              className="footer_logo_img"
              src="/icon_300x300.png"
              alt="Tesseract Software"
            />
            <span className="footer_logo_text">
              <span>Proto</span>
              <span>blade</span>
            </span>
          </NavLink>
          <p className="footer_parent_brand">
            Built by{" "}
            <a
              href="https://www.tesseractsoftware.co.uk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tesseract Software
            </a>
          </p>
        </div>
        <div>
          <div className="footer_links">
            <div className="footer_links_group">
              <h3>Navigation</h3>
              <NavLink to="/">Home</NavLink>
              {/* TEMP (holding page): hidden until launch
              <NavLink to="/nomenclature">Nomenclature</NavLink>
              <NavLink to="/design">Design</NavLink>
              <NavLink to="/jobs">Jobs</NavLink>
              */}
            </div>
            <div className="footer_links_group">
              <h3>Company</h3>
              {/* TEMP (holding page): hidden until launch
              <NavLink to="/about">About Us</NavLink>
              */}
              <a href="mailto:support@tesseractsoftware.co.uk">Contact Us</a>
              {/* TEMP (holding page): hidden until launch
              <NavLink to="/privacy-policy">Privacy Policy</NavLink>
              <NavLink to="/terms-of-service">Terms of Service</NavLink>
              */}
            </div>
          </div>
        </div>
        <div className="footer_other">
          <div className="scroll-up_container" onClick={scrollToTop}>
            <FaArrowUp />
          </div>
          <div className="footer_socials">
            <a
              href="https://www.linkedin.com/company/tesseract-software-limited/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tesseract Software on LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:support@tesseractsoftware.co.uk"
              aria-label="Email support"
            >
              <MdMail />
            </a>
            <a
              href="https://github.com/tesseractsoftware"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tesseract Software on GitHub"
            >
              <IoLogoGithub />
            </a>
            <a
              href="https://discord.gg/QEgWEDrM5"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Protoblade Discord server"
            >
              <FaDiscord />
            </a>
          </div>
        </div>
      </div>
      <div className="footer_bottom">
        <p>2026 Tesseract Software. All rights reserved</p>
      </div>
    </footer>
  );
}
