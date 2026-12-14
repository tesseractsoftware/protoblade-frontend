import { Link, NavLink } from "react-router-dom";

export default function NavigationBar() {
  return (
    <nav className="header">
      <div className="header_logo">
        <NavLink to="/">
          <img
            className="header_logo_img"
            src="/logo_50x50.png"
            alt="Tesseract Software"
          />

          <span className="header_logo_text">
            <span>Proto</span>
            <span>blade</span>
          </span>
        </NavLink>
      </div>
      <div className="header_links">
        <NavLink to="/">Home</NavLink>
        {/* TEMP (holding page): hidden until launch
        <NavLink to="/nomenclature">Nomenclature</NavLink>
        <NavLink to="/design">Design</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        */}
      </div>
    </nav>
  );
}
