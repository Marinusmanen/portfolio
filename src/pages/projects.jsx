import { useContext, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { LanguageContext } from "../components/Language";
import Seo from "../components/Seo";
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

  return (
    <main className="container mx-auto px-4 py-12">
      <Seo title={t("seo.projects.title")} description={t("seo.projects.description")} />
      <h1 className="text-4xl font-bold text-center mb-12 text-(--text)">
        {t("projects.title")}
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveTab("school")}
          className={`px-6 py-2 rounded-full font-semibold transition
            ${activeTab === "school"
              ? "bg-(--primary) text-white"
              : "bg-gray-200 text-gray-700"}`}
        >
          {t("projects.tabSchool")}
        </button>

        <button
          onClick={() => setActiveTab("eigen")}
          className={`px-6 py-2 rounded-full font-semibold transition
            ${activeTab === "eigen"
              ? "bg-(--primary) text-white"
              : "bg-gray-200 text-gray-700"}`}
        >
          {t("projects.tabOwn")}
        </button>
      </div>

      {/* Project Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
