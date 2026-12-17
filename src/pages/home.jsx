import { useContext } from "react";
import { siteConfig } from "../siteConfig";
import TimeLineDragger from "../components/UnityTimeLine";
import { HeroDecor, TraceDivider } from "../components/Decor.jsx";
import { LanguageContext } from "../components/Language";
import Seo from "../components/Seo";
import Foto2 from "../pictures/Foto_Portfolio2.webp";
import Foto3 from "../pictures/Foto_Portfolio3.webp";

export default function Home() {
  const { t } = useContext(LanguageContext);

  return (
    <div>
      <Seo title={t("seo.home.title")} description={t("seo.home.description")} />

      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        {/* Decorations: PCB traces, VR grid, mocap / electronics / code / VR drawings */}
        <HeroDecor />

        {/* Decoratieve glow achter foto */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-(--accent) rounded-full blur-3xl opacity-20" />

        {/* Informatie */}
        <div className="container mx-auto flex flex-col items-center text-center relative z-10">
          {/* Foto midden */}
          <img
            src={siteConfig.aboutImage}
            alt={siteConfig.name}
            className="w-70 h-70 object-cover border-5 border-(--accent) shadow-lg mb-6"
          />

          {/* Naam en Rol */}
          <h1 className="text-4xl sm:text-5xl font-bold text-(--text) mb-2">
            {siteConfig.name}
          </h1>
          <p className="text-xl text-(--accent) font-medium mb-4">
            {t("home.role")}
          </p>

          {/* Tagline */}
          <p className="text-lg text-(--muted) max-w-xl mb-8">
            {t("home.tagline")}
          </p>
        </div>
      </section>

      <TraceDivider />

      {/* Timeline Title */}
      <div className="container mx-auto text-center mt-8">
        <h2 className="text-3xl font-bold text-(--text)">
          {t("home.timelineTitle")}
        </h2>
      </div>

      {/* TimeLine + Dragger Component */}
      <div className="container mx-auto mt-8 px-4">
        <TimeLineDragger />
      </div>

      <TraceDivider />

      {/* Foto + tekst blokken */}
      <section className="container mx-auto px-4 py-16 flex flex-col gap-16">
        {/* Blok 1: foto links, tekst rechts */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <img
            src={Foto2}
            alt="Foto two"
            className="w-full max-w-80 h-96 object-cover border-5 border-(--accent) shadow-lg shrink-0"
          />
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-(--text) mb-3">
              {t("home.interest.title")}
            </h3>
            <p className="text-lg text-(--muted)">
              {t("home.interest.text")}
            </p>
          </div>
        </div>

        {/* Blok 2: tekst links, foto rechts */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
          <img
            src={Foto3}
            alt="Foto three"
            className="w-full max-w-80 h-96 object-cover border-5 border-(--accent) shadow-lg shrink-0"
          />
          <div className="text-center md:text-right">
            <h3 className="text-2xl font-bold text-(--text) mb-3">
              {t("home.education.title")}
            </h3>
            <p className="text-lg text-(--muted)">
              {t("home.education.text")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}