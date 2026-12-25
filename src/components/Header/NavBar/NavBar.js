import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { LuMenu, LuX } from "react-icons/lu";
import ThemeToggle from "../../ui/ThemeToggle";
import { navItems } from "../../../data/content";
import "./_nav-bar.scss";

function NavBar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const el = document.documentElement;
      setAtBottom(window.innerHeight + window.scrollY >= el.scrollHeight - 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav container" aria-label="Primary">
        <Link
          to="home"
          smooth
          duration={400}
          offset={-90}
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">M</span>
          <span className="brand-name">Muthuvignesh</span>
        </Link>

        <ul id="primary-menu" className={`nav-list ${open ? "is-open" : ""} ${atBottom ? "at-bottom" : ""}`}>
          {navItems.map((item, idx) => (
            <li key={item.id} className={idx === navItems.length - 1 ? "is-last" : ""}>
              <Link
                activeClass="active"
                to={item.id}
                spy
                smooth
                offset={item.offset}
                duration={400}
                href={`#${item.id}`}
                tabIndex={0}
                onClick={() => setOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setOpen(false);
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="primary-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
