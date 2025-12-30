import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <header className="navbar">
      <h1 className="navbar-logo">
        <Link to="/">Mi E-Commerce</Link>
      </h1>

      <nav className="navbar-links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
        >
          Inicio
        </NavLink>

        <NavLink
          to="/category/remeras"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
        >
          Remeras
        </NavLink>

        <NavLink
          to="/category/pantalones"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
        >
          Pantalones
        </NavLink>

        <NavLink
          to="/category/zapatillas"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
        >
          Zapatillas
        </NavLink>
      </nav>

      <div style={{ marginLeft: "1rem" }}>
        <CartWidget />
      </div>
    </header>
  );
};

export default NavBar;
