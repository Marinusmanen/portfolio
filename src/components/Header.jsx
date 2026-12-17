import { Link, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "./Language";
import LanguageSwitcher from "./LanguageSwitcher";

// Desktop = breed scherm EN een muis/trackpad (zelfde regel als de timeline).
// Alles anders (telefoon, tablet, touch) krijgt het hamburger-menu.
const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(DESKTOP_QUERY).matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

const NAV_ITEMS = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/projects", key: "nav.projects" },
  { to: "/contact", key: "nav.contact" },
];

export default function Header() {
  const location = useLocation();
  const { t } = useContext(LanguageContext);
  const isDesktop = useIsDesktop();

  const [showDropdown, setShowDropdown] = useState(false); // desktop: hover-menu
  const [menuOpen, setMenuOpen] = useState(false); // mobiel/tablet: hamburger
  const triggerDistance = 80;

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/" || location.pathname.startsWith("/home");
    }
    return location.pathname.startsWith(path);
  };

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  // Desktop: menu verschijnt als de muis bovenin komt
  useEffect(() => {
    if (!isDesktop) return;
    const handleMouseMove = (e) => {
      setShowDropdown(e.clientY < 80 + triggerDistance);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isDesktop]);

  // Mobiel menu sluiten bij paginawissel, Escape of overschakelen naar desktop
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
    else setShowDropdown(false);
  }, [isDesktop]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-(--surface) border-b border-(--bordercolor)">
        <nav
          className={`relative container mx-auto px-4 flex items-center justify-center ${
            isDesktop ? "h-20" : "h-16"
          }`}
        >
          {/* Hamburger (alleen mobiel/tablet) */}
          {!isDesktop && (
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="absolute left-4 w-10 h-10 flex items-center justify-center rounded border border-(--bordercolor) text-(--text) hover:border-(--accent) transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          )}

          {/* Naam */}
          <Link
            to="/"
            onClick={scrollToTop}
            className="truncate text-lg min-[400px]:text-xl sm:text-3xl md:text-4xl font-bold tracking-wide text-(--accent) hover:opacity-80 transition-opacity"
          >
            Marijn van Veggel
          </Link>

          {/* Taalkiezer rechts */}
          <div className="absolute right-4">
            <LanguageSwitcher />
          </div>
        </nav>
      </header>

      {/* MOBIEL / TABLET MENU */}
      {!isDesktop && menuOpen && (
        <>
          {/* Achtergrond: tik erbuiten om te sluiten */}
          <div
            className="fixed inset-0 top-16 z-30 bg-black/50"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            className="fixed top-16 left-0 w-full z-40 bg-(--surface) border-b border-(--bordercolor) shadow-xl"
          >
            <ul className="container mx-auto px-4 py-2 flex flex-col">
              {NAV_ITEMS.map(({ to, key }) => (
                <li key={to} className="border-b border-(--bordercolor) last:border-b-0">
                  <Link
                    to={to}
                    onClick={scrollToTop}
                    className={`block py-4 text-xl transition-colors ${
                      isActive(to)
                        ? "text-(--accent) font-semibold"
                        : "text-(--muted) hover:text-(--text)"
                    }`}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* DESKTOP DROPDOWN (hover) */}
      {isDesktop && (
        <div
          className={`fixed top-20 left-0 w-full z-40 transition-all duration-300 ${
            showDropdown
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="bg-(--surface) border-b border-(--bordercolor) shadow-xl">
            <div className="container mx-auto px-4 py-6 flex gap-12 justify-center">
              {NAV_ITEMS.map(({ to, key }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={scrollToTop}
                  className={`text-lg md:text-xl transition-colors ${
                    isActive(to)
                      ? "text-(--accent) font-semibold"
                      : "text-(--muted) hover:text-(--text)"
                  }`}
                >
                  {t(key)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
