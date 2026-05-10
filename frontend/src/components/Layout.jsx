import { NavLink } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav-wrapper">
          <h1 className="site-title">Expert Session Booking</h1>
          <nav aria-label="Main navigation">
            <ul className="nav-list">
              <li>
                <NavLink
                  to="/experts"
                  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                  Experts
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/my-bookings"
                  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                  My Bookings
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" className="container main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
