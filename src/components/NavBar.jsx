import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">TechStore</h2>
      <div className="links">
        <Link to="/">Inicio</Link>
        <Link to="/category/perifericos">Periféricos</Link>
        <Link to="/category/pantallas">Pantallas</Link>
        <Link to="/category/computacion">Computación</Link>
      </div>
    </nav>
  );
};

export default NavBar;
