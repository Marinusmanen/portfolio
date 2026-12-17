import { Link } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../components/Language.jsx";
import Seo from "../components/Seo";
import { siteConfig } from "../siteConfig";

const text = {
  nl: {
    title: "Pagina niet gevonden",
    sub: "Oeps! Deze pagina bestaat niet, of is verplaatst.",
    //error: "MissingReferenceException: de pagina die je zoekt is vernietigd of nooit aangemaakt.",
    button: "Terug naar home",
  },
  en: {
    title: "Page not found",
    sub: "Oops! This page doesn't exist, or has been moved.",
    //error: "MissingReferenceException: the page you are looking for has been destroyed or was never created.",
    button: "Back to home",
  },
};

function BrokenCircuit() {
  return (
    <svg
      viewBox="0 0 400 140"
      className="w-full max-w-md text-(--accent)"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Intacte baan (gedimd) */}
      <g className="text-(--bordercolor)" stroke="currentColor">
        <path d="M30 105 H370" />
        <circle cx="30" cy="105" r="6" fill="var(--bg)" />
        <circle cx="370" cy="105" r="6" fill="var(--bg)" />
        <circle cx="200" cy="105" r="4" fill="var(--bg)" />
      </g>

      {/* Gebroken baan, linkerkant */}
      <path d="M30 60 H110 L140 30 H200" />
      <circle cx="30" cy="60" r="7" fill="var(--bg)" />
      <circle cx="200" cy="30" r="3.5" fill="currentColor" />

      {/* Gebroken baan, rechterkant (verbonden maar los) */}
      <path
        d="M370 60 H300 L270 30 H240"
        className="text-(--muted)"
        stroke="currentColor"
      />
      <circle cx="370" cy="60" r="7" fill="var(--bg)" className="text-(--muted)" stroke="currentColor" />
      <circle cx="240" cy="30" r="3.5" fill="currentColor" className="text-(--muted)" />

      {/* Vonk op de breuk */}
      <g className="animate-pulse text-(--accent-hover)" stroke="currentColor">
        <path d="M212 18 L220 30 L214 30 L224 44" />
        <path d="M206 42 L200 50" />
        <path d="M232 16 L238 8" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  const { lang } = useContext(LanguageContext);
  const t = text[lang] ?? text.nl;

  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <Seo title={`${t.title} | ${siteConfig.name}`} noindex />
      <BrokenCircuit />

      <h1 className="mt-6 text-8xl sm:text-9xl font-bold tracking-tight text-(--text)">
        4<span className="text-(--accent)">0</span>4
      </h1>

      <p className="mt-4 text-2xl font-semibold text-(--text)">{t.title}</p>
      <p className="mt-2 text-(--muted)">{t.sub}</p>

      {/* <pre className="mt-8 max-w-xl overflow-x-auto rounded-(--radius-md) border border-(--bordercolor) bg-(--surface) px-4 py-3 text-left text-xs sm:text-sm text-(--muted) font-mono shadow-(--shadow-sm)">
        {t.error}
      </pre> */}

      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-(--accent) px-6 py-3 font-semibold text-(--accent-text) shadow-(--shadow-lg) transition hover:bg-(--accent-hover)"
      >
        {t.button}
      </Link>
    </main>
  );
}