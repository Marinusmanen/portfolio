import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../siteConfig";
import { LanguageContext } from "../components/Language";
import Seo from "../components/Seo";
import { GitHub, LinkedIn, Envelope, ChevronRight } from "../components/icons/icons.jsx";
import {
  PageHero,
  TraceDivider,
  VrHeadset,
  MocapSkeleton,
  ChipWithTraces,
} from "../components/Decor.jsx";

// Email-kaart in de stijl van een code editor, met kopieerknop
function EmailTerminal() {
  const { t } = useContext(LanguageContext);
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const email = siteConfig.socials.email;

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* klembord niet beschikbaar: de mailto-knop werkt nog steeds */
    }
  };

  return (
    <div className="bg-(--surface) rounded-lg border border-(--bordercolor) shadow-(--shadow-lg) overflow-hidden flex flex-col">
      {/* Titelbalk */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-(--bordercolor)">
        <span className="w-3 h-3 rounded-full bg-(--accent)" />
        <span className="w-3 h-3 rounded-full border border-(--muted)" />
        <span className="w-3 h-3 rounded-full border border-(--muted)" />
        <span className="ml-3 text-sm text-(--muted) font-mono">Contact.cs</span>
      </div>

      {/* Code */}
      <pre className="px-5 py-5 text-sm sm:text-base font-mono leading-relaxed overflow-x-auto text-(--muted)">
        <code>
          <span className="text-(--muted)/70">{`// ${t("contact.codeComment")}`}</span>
          {"\n"}
          <span className="text-(--accent)">var</span> marijn ={" "}
          <span className="text-(--accent)">new</span>{" "}
          <span className="text-(--text)">Developer</span>(
          <span className="text-(--accent-hover)">"{siteConfig.name}"</span>);
          {"\n"}
          marijn.<span className="text-(--text)">SendMessage</span>(
          <span className="text-(--accent-hover) break-all">"{email}"</span>);
        </code>
      </pre>

      {/* Knoppen */}
      <div className="px-5 pb-5 mt-auto flex flex-col sm:flex-row gap-3">
        <a
          href={`mailto:${email}`}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-(--accent) text-(--accent-text) rounded-lg font-semibold hover:bg-(--accent-hover) transition-colors"
        >
          <Envelope className="w-5 h-5 shrink-0" />
          {t("contact.send")}
        </a>
        <button
          type="button"
          onClick={copy}
          className="flex-1 px-6 py-3 rounded-lg font-semibold border border-(--bordercolor) text-(--text) hover:border-(--accent) hover:text-(--accent) transition-colors font-mono"
        >
          <span aria-live="polite">{copied ? `✓ ${t("contact.copied")}` : t("contact.copy")}</span>
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  const { t } = useContext(LanguageContext);

  const socialLinks = [
    { name: "GitHub", url: siteConfig.socials.github, description: t("contact.github"), icon: <GitHub className="w-7 h-7" /> },
    { name: "LinkedIn", url: siteConfig.socials.linkedin, description: t("contact.linkedin"), icon: <LinkedIn className="w-7 h-7" /> },
  ];

  const topics = [
    { key: "xr", art: <VrHeadset className="w-32 h-20" /> },
    { key: "mocap", art: <MocapSkeleton className="w-12 h-24" /> },
    { key: "hardware", art: <ChipWithTraces className="w-32 h-24" /> },
  ];

  return (
    <div>
      <Seo title={t("seo.contact.title")} description={t("seo.contact.description")} />

      <PageHero prompt="ping marijn" title="Contact" subtitle={t("contact.intro")} />

      <TraceDivider />

      {/* Email + socials */}
      <section className="container mx-auto max-w-5xl px-4 py-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-(--text) mb-2">{t("contact.direct")}</h2>
          <p className="text-(--muted) mb-5">{t("contact.directText")}</p>
          <EmailTerminal />
        </div>

        <div className="lg:col-span-2 flex flex-col">
          <h2 className="text-2xl font-bold text-(--text) mb-2">{t("contact.findOnline")}</h2>
          <p className="text-(--muted) mb-5">{t("contact.findOnlineText")}</p>
          <div className="flex flex-col gap-4 flex-1">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 p-5 bg-(--surface) rounded-lg border border-(--bordercolor) hover:border-(--accent) hover:-translate-y-0.5 transition-all flex items-center gap-4"
              >
                <div className="w-12 h-12 shrink-0 rounded-full bg-(--bg) flex items-center justify-center text-(--muted) group-hover:text-(--accent) group-hover:bg-(--accent)/10 transition-colors">
                  {social.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-(--text) group-hover:text-(--accent) transition-colors">
                    {social.name}
                  </h3>
                  <p className="text-sm text-(--muted)">{social.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-(--muted) group-hover:text-(--accent) group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <TraceDivider />

      {/* Onderwerpen */}
      <section className="container mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-3xl font-bold text-(--text) text-center mb-8">{t("contact.topicsTitle")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topics.map(({ key, art }) => (
            <div
              key={key}
              className="group bg-(--surface) rounded-lg border border-(--bordercolor) hover:border-(--accent) transition-colors p-6 flex flex-col items-center text-center"
            >
              <div className="h-28 flex items-center justify-center text-(--accent) opacity-70 group-hover:opacity-100 transition-opacity mb-4">
                {art}
              </div>
              <h3 className="text-xl font-semibold text-(--text) mb-2">{t(`contact.topics.${key}.title`)}</h3>
              <p className="text-(--muted)">{t(`contact.topics.${key}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Afsluiter */}
      <section className="container mx-auto max-w-5xl px-4 pb-16">
        <div className="bg-(--surface) rounded-lg border border-(--bordercolor) p-8 text-center">
          <p className="text-lg text-(--muted) mb-5">{t("contact.outro")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/projects"
              onClick={() => window.scrollTo(0, 0)}
              className="px-6 py-3 bg-(--accent) text-(--accent-text) rounded-lg font-semibold hover:bg-(--accent-hover) transition-colors"
            >
              {t("home.featuredAll")}
            </Link>
            <Link
              to="/about"
              onClick={() => window.scrollTo(0, 0)}
              className="px-6 py-3 rounded-lg font-semibold border border-(--bordercolor) text-(--text) hover:border-(--accent) hover:text-(--accent) transition-colors"
            >
              Skills & CV →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
