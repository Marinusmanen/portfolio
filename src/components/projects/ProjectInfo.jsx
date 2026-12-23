import { useContext } from "react";
import { LanguageContext } from "../Language";

// "git" mag één link zijn of een lijst. Een link naar een branch
// (.../tree/WebInterface) krijgt de branchnaam in de knop.
function gitLinks(git) {
  const list = Array.isArray(git) ? git : git ? [git] : [];
  return list.map((url) => {
    const branch = url.match(/\/tree\/([^/?#]+)/)?.[1];
    return { url, label: branch ? `GitHub · ${decodeURIComponent(branch)}` : "GitHub" };
  });
}

export default function ProjectInfo({ project }) {
  const { t } = useContext(LanguageContext);
    const paragraphs = project.description.split("\n\n");

  return (
    <div className="mb-4 pb-8 ml-4 mr-4">
      {/* Grid layout: 2 columns on desktop, stacks on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Description - takes 2 columns on desktop */}
        <div className="md:col-span-2 space-y-3">
          <h2 className="text-xl font-semibold text-(--text)">{t("project.about")}</h2>

          {/* Render each paragraph separately for better spacing */}
          {paragraphs.map((text, i) => (
            <p key={i} className="leading-relaxed text-(--muted)">
              {text}
            </p>
          ))}
        </div>

        {/* Project details sidebar */}
        <div className="h-fit md:self-start bg-(--surface) border border-(--bordercolor) rounded-lg p-5">
          <h3 className="text-xl font-semibold mb-4 text-(--text) border-b border-(--bordercolor) pb-2">Details</h3>

          <ul className="text-sm space-y-2 text-(--muted)">
            <li className="flex justify-between border-b border-(--bordercolor) pb-1">
              <span className="font-medium text-(--text)">{t("project.role")}</span>
              <span>{project.projectRole}</span>
            </li>

            <li className="flex justify-between border-b border-(--bordercolor) pb-1">
              <span className="font-medium text-(--text)">{t("project.timeline")}</span>
              <span>{project.timeline}</span>
            </li>

              <li className="flex justify-between border-b border-(--bordercolor) pb-1">
                <span className="font-medium text-(--text)">Status</span>
                <span>{project.Status || t("project.unknown")}</span>
              </li>

            {project.year && project.year !== "-" && (
              <li className="flex justify-between border-b border-(--bordercolor) pb-1">
                <span className="font-medium text-(--text)">{t("project.schoolYear")}</span>
                <span>{project.year}</span>
              </li>
            )}

            <li className="flex justify-between items-center pb-1">
              <span className="font-medium text-(--text)">Tags</span>
              <div className="flex flex-wrap gap-1.5 justify-end">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          </ul>

          {/* Action buttons - shown if links exist */}
          {(gitLinks(project.git).length > 0 || project.itch) && (
            <div className="mt-4 flex flex-wrap gap-2 justify-end">
              {gitLinks(project.git).map(({ url, label }) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                   className="px-3 py-2 bg-(--bg) border border-(--bordercolor) rounded-lg 
                              hover:border-(--accent) text-sm transition-colors">
                  {label}
                </a>
              ))}
              {project.itch && (
                <a href={project.itch} target="_blank" rel="noopener noreferrer"
                   className="px-3 py-2 bg-(--accent) text-(--accent-text) rounded-lg 
                              hover:bg-(--accent-hover) text-sm transition-colors">
                  Itch.io
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}