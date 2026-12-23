import { useContext, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { LanguageContext } from "../components/Language";
import Seo from "../components/Seo";
import { PageHero, TraceDivider } from "../components/Decor.jsx";
import { localizeProject } from "../utils/localizeProject";

// Twee losse bronbestanden, met elk hun eigen Engelse overlay
import projectData from "../data/projectdata.json";
import projectDataEn from "../data/projectdata.en.json";
import projectDataEigen from "../data/projectdata_eigen.json";
import projectDataEigenEn from "../data/projectdata_eigen.en.json";

export default function Projects() {
  const { lang, t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("school");

  const projects =
    activeTab === "school"
      ? projectData.projects.map((p) => localizeProject(p, lang, projectDataEn))
      : projectDataEigen.projects.map((p) =>
          localizeProject(p, lang, projectDataEigenEn)
        );

  const tabs = [
    { key: "school", label: t("projects.tabSchool"), count: projectData.projects.length },
    { key: "eigen", label: t("projects.tabOwn"), count: projectDataEigen.projects.length },
  ];

  return (
    <div>
      <Seo title={t("seo.projects.title")} description={t("seo.projects.description")} />
      <PageHero
        prompt={`ls projects/${activeTab}`}
        title={t("projects.title")}
        subtitle={t("projects.intro")}
      >
        {/* Tabs */}
        <div className="flex justify-center gap-3 mt-8" role="tablist">
          {tabs.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-2 rounded-full font-semibold border transition-colors ${
                activeTab === key
                  ? "bg-(--accent) text-(--accent-text) border-(--accent)"
                  : "bg-(--surface) text-(--muted) border-(--bordercolor) hover:border-(--accent) hover:text-(--text)"
              }`}
            >
              {label}
              <span className="ml-2 font-mono text-sm opacity-70">{count}</span>
            </button>
          ))}
        </div>
      </PageHero>

      <TraceDivider />

      {/* Project Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
