import { Link } from "react-router-dom";
import logo from "../logo.svg";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="Logo" height={32} />
        <span>MyApp</span>
      </div>
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}