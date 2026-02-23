import { Link } from "react-router-dom";

function Navbar({ dark, setDark }) {
  return (
    <nav className="navbar">
      <div className="logo">JobTrack Pro</div>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add Job</Link>

        <button
          className="theme-btn"
          onClick={() => setDark(!dark)}
        >
          {dark ? "☀" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;