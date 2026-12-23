import { useContext } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "../siteConfig";
import { LanguageContext } from "../components/Language";
import Seo from "../components/Seo";
import { PageHero, TraceDivider } from "../components/Decor.jsx";
import { Download, Users, Tech } from "../components/icons/icons.jsx";
import projectData from "../data/projectdata.json";
import projectDataEigen from "../data/projectdata_eigen.json";

// Telt hoe vaak elke tag voorkomt in alle projecten (school + eigen),
// zodat de "tools"-lijst automatisch meegroeit met nieuwe projecten.
const toolCounts = Object.entries(
  [...projectData.projects, ...projectDataEigen.projects]
    .flatMap((p) => p.tags ?? [])
    .reduce((acc, tag) => ({ ...acc, [tag]: (acc[tag] ?? 0) + 1 }), {})
).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

function SkillList({ title, icon, items }) {
  return (
    <section className="bg-(--surface) border border-(--bordercolor) rounded-lg p-6">
      <h2 className="text-lg font-semibold text-(--text) mb-4 flex items-center gap-2">
        {icon}
        {title}
      </h2>
      <ul className="space-y-2">
        {items.map((skill) => (
          <li key={skill} className="flex items-start gap-2 text-(--muted)">
            <span className="text-(--accent) mt-1">•</span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function About() {
  const { t } = useContext(LanguageContext);

  return (
    <div>
      <Seo title={t("seo.about.title")} description={t("seo.about.description")} />

      <PageHero prompt="cat skills.txt" title={t("about.title")} subtitle={t("about.intro")}>
        <a
          href={siteConfig.cv}
          download="CV_MarijnvanVeggel.pdf"
          className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 bg-(--accent) text-(--accent-text) rounded-lg font-semibold hover:bg-(--accent-hover) transition-colors"
        >
          <Download className="w-5 h-5" />
          Download CV
        </a>
      </PageHero>

      <TraceDivider />

      <div className="container mx-auto max-w-5xl px-4 py-12 flex flex-col gap-8">
        {/* Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkillList
            title="Hard Skills"
            icon={<Tech className="w-5 h-5 text-(--accent)" />}
            items={t("about.hardSkills")}
          />
          <SkillList
            title="Soft Skills"
            icon={<Users className="w-5 h-5 text-(--accent)" />}
            items={t("about.softSkills")}
          />
        </div>

        {/* Tools uit de projecten */}
        <section className="bg-(--surface) border border-(--bordercolor) rounded-lg p-6">
          <h2 className="text-lg font-semibold text-(--text) mb-1">{t("about.toolsTitle")}</h2>
          <p className="text-sm text-(--muted) mb-5">{t("about.toolsText")}</p>
          <ul className="flex flex-wrap gap-3">
            {toolCounts.map(([tool, count]) => (
              <li
                key={tool}
                className="px-4 py-2 bg-(--surface-alt) rounded-lg text-sm font-medium border border-(--bordercolor) text-(--text)"
              >
                {tool}
                <span className="ml-2 text-(--accent) font-semibold">×{count}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link
              to="/projects"
              onClick={() => window.scrollTo(0, 0)}
              className="text-(--accent) font-semibold hover:underline"
            >
              {t("home.featuredAll")}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
