import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const closeNavbar = () => {
    try {
      const navEl = document.getElementById("navbarNav");
      if (!navEl) return;
      if (navEl.classList.contains("show") && window.bootstrap) {
        const bsCollapse =
          window.bootstrap.Collapse.getInstance(navEl) ||
          new window.bootstrap.Collapse(navEl);
        bsCollapse.hide();
      }
    } catch (err) {}
  };

  const handleDropdownNav = (path) => {
    closeNavbar();
    navigate(path);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          API Hub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse navbar-dropdown-fix"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" onClick={closeNavbar}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={closeNavbar}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={closeNavbar}>
                Contact
              </NavLink>
            </li>

            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link border-0 p-0"
                id="apiDropdown"
                type="button"
                data-bs-toggle="dropdown"
                data-bs-auto-close="true"
                aria-expanded="false"
                aria-haspopup="true"
              >
                API Apps
              </button>

              <ul className="dropdown-menu dropdown-menu-end dropdown-menu-custom shadow-lg">
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleDropdownNav("/weather")}
                  >
                    🌤️ Weather
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleDropdownNav("/products")}
                  >
                    🛒 Store
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleDropdownNav("/recipes")}
                  >
                    🍳 Recipes
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleDropdownNav("/movies")}
                  >
                    🎬 Movies
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleDropdownNav("/news")}
                  >
                    📰 News
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
