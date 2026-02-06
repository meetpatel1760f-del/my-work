import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>My Frontend App</h2>
      <div>
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/login" className="nav-link">Login</Link>
      </div>
    </div>
  );
}

export default Navbar;
