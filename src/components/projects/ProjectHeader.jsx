import { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../Language";

export default function ProjectHeader({ project }) {
  const { t } = useContext(LanguageContext);
  return (
    <div className="relative w-full mb-4 overflow-hidden">
      
      {/* Banner */}
      <img 
        src={project.thumbnail} 
        alt={project.title}
        className="w-full h-48 sm:h-64 object-cover" 
      />

      {/* Verloop onderaan zodat titel en tagline leesbaar blijven */}
      <div className="absolute inset-0 bg-linear-to-t from-(--bg) via-(--bg)/40 to-transparent pointer-events-none" />

      {/* Terug naar projecten */}
      <Link
        to="/projects"
        aria-label={t("project.back")}
        className="absolute top-3 left-4 px-3 py-1 rounded-md bg-(--bg)/70 backdrop-blur-sm border border-(--bordercolor) font-mono text-sm text-(--muted) hover:text-(--accent) hover:border-(--accent) transition-colors"
      >
        ← ~/projects/<span className="text-(--accent)">{project.id}</span>
      </Link>

      {/* Overlay */}
      <div className="absolute bottom-4 left-4">
        
        {project.logo ? (
          <>
            <img 
              src={
                typeof project.logo === "string"
                  ? project.logo
                  : project.logo.src
              }
              alt={`${project.title} logo`}
              className={`
                ${
                  typeof project.logo === "object" && project.logo.className
                    ? project.logo.className
                    : "h-20"
                }
                object-contain drop-shadow-md mb-2
              `}
            />

            <p className="text-base text-(--text) max-w-xl drop-shadow-sm font-medium">
              {project.tagline}
            </p>
          </>
        ) : (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-(--text) drop-shadow-md mb-1">
              {project.title}
            </h1>

            <p className="text-base text-(--text) max-w-xl drop-shadow-sm font-medium">
              {project.tagline}
            </p>
          </>
        )}

      </div>
    </div>
  );
}