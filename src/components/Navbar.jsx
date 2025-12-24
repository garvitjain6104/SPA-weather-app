import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">SkyCast</h2>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/weather" className="nav-link">Weather</Link>
      </div>
    </nav>
  );
};

export default Navbar;