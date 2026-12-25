import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Logo from "./Logo";
import TmdbCredit from "./TmdbCredit";
import "./Layout.css";

function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleLogout = async () => {
    const { data } = await supabase.auth.getSession();
    const isGuest = data.session?.user.is_anonymous;

    if (
      isGuest &&
      !window.confirm("ゲストのデータは消えます。ログアウトしますか？")
    ) {
      return;
    }

    setIsOpen(false);
    await supabase.auth.signOut();
  };

  return (
    <>
      <header className={isHome ? "header header--large" : "header"}>
        <Link to="/" aria-label="一覧へ" className="header__logo">
          <Logo size={isHome ? "large" : "small"} />
        </Link>
        <button
          type="button"
          className="header__menu"
          aria-label="メニューを開く"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <nav className={isOpen ? "nav nav--open" : "nav"}>
          <button
            type="button"
            className="nav__close"
            aria-label="メニューを閉じる"
            onClick={() => setIsOpen(false)}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
            onClick={() => setIsOpen(false)}
          >
            LOG<span className="nav__sub">一覧</span>
          </NavLink>
          <NavLink
            to="/stats"
            end
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
            onClick={() => setIsOpen(false)}
          >
            STATS<span className="nav__sub">記録</span>
          </NavLink>
          <button
            type="button"
            className="nav__link nav__logout"
            onClick={handleLogout}
          >
            LOGOUT<span className="nav__sub">ログアウト</span>
          </button>
          <TmdbCredit />
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
