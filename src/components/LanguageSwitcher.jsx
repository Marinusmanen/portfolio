import { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "./Language";

/* Vlaggen als inline SVG (emoji-vlaggen worden op Windows niet getoond) */
function FlagNL({ className = "" }) {
  return (
    <svg viewBox="0 0 9 6" className={className} aria-hidden="true">
      <rect width="9" height="2" y="0" fill="#AE1C28" />
      <rect width="9" height="2" y="2" fill="#FFFFFF" />
      <rect width="9" height="2" y="4" fill="#21468B" />
    </svg>
  );
}

function FlagEN({ className = "" }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0v40M0 20h60" stroke="#FFFFFF" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
    </svg>
  );
}

const LANGUAGES = [
  { code: "nl", short: "NL", label: "Nederlands", Flag: FlagNL },
  { code: "en", short: "EN", label: "English", Flag: FlagEN },
];

export default function LanguageSwitcher() {
  const { lang, changeLang } = useContext(LanguageContext);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Sluit bij klik buiten het menu of op Escape
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const select = (code) => {
    changeLang(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      {/* Knop: toont de huidige taal */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 px-2 sm:px-3 py-1 border border-(--bordercolor) rounded hover:bg-(--surface-hover) transition-colors"
      >
        <current.Flag className="w-6 h-4 rounded-sm shadow-sm" />
        <span className="hidden sm:inline text-sm font-semibold">{current.short}</span>
        <svg
          viewBox="0 0 20 20"
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 min-w-40 rounded-lg border border-(--bordercolor) bg-(--surface) shadow-xl overflow-hidden z-50"
        >
          {LANGUAGES.map(({ code, label, Flag }) => {
            const selected = code === lang;
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => select(code)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-(--surface-hover) ${
                    selected ? "text-(--accent) font-semibold" : "text-(--text)"
                  }`}
                >
                  <Flag className="w-6 h-4 rounded-sm shadow-sm" />
                  <span className="flex-1">{label}</span>
                  {selected && <span aria-hidden="true">✓</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}