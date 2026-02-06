/* hantera routing i React-applikationer. */
import { NavLink } from "react-router-dom";
import "./Navbar.css";

/* navigeringen mellan olika sidor i appen fungerar. */
function Navbar() {
  const style = { marginRight: "15px", textDecoration: "none", color: "red" };
  const activeStyle = { fontWeight: "bold", color: "darkred" };

  /* Här ser ni navigeringslänkarna för appen */
  return (
    <nav className='navbar'style={{ marginBottom: "20px" }}>
      <NavLink to="/"  end>
        Home
      </NavLink>
      <NavLink to="/about">
        About
      </NavLink>
      <NavLink to="/watchlist">
        Watchlist
      </NavLink>
      <NavLink to="/contact">
        Contact
      </NavLink>

    </nav>
  );
}

/* Här exporterar vi komponenten Navbar */
export default Navbar;
