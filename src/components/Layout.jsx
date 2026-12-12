import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import "./Layout.css";

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <header className={isHome ? "header header--large" : "header"}>
        <Link to="/" aria-label="一覧へ" className="header__logo">
          <Logo size={isHome ? "large" : "small"} />
        </Link>
        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            LOG<span className="nav__sub">一覧</span>
          </NavLink>
          <NavLink
            to="/stats"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            STATS<span className="nav__sub">記録</span>
          </NavLink>
          <button type="button" className="nav__link nav__logout">
            LOGOUT<span className="nav__sub">ログアウト</span>
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
