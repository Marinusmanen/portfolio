import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

// Taal + bestandsnaam voor de titelbalk. Staat er "language" en/of "file"
// in de JSON, dan wint dat. Anders wordt het uit de code zelf afgeleid:
// Arduino sketch (.ino), C++ (.cpp) of standaard Unity C# (.cs)
const EXT_LANG = { ts: "typescript", tsx: "tsx", js: "javascript", jsx: "jsx", sql: "sql", prisma: "graphql", php: "php", py: "python", cs: "csharp", cpp: "cpp", ino: "cpp" };

function codeFile(code = "", file, language) {
  if (file || language) {
    const ext = file?.split(".").pop()?.toLowerCase();
    return { lang: language ?? EXT_LANG[ext] ?? "text", file: file ?? "Script" };
  }
  const className = code.match(/\b(?:class|struct)\s+([A-Za-z_]\w*)/)?.[1];
  if (/void\s+setup\s*\(/.test(code)) return { lang: "cpp", file: "Sketch.ino" };
  if (/#include|std::/.test(code)) return { lang: "cpp", file: `${className ?? "main"}.cpp` };
  return { lang: "csharp", file: `${className ?? "Script"}.cs` };
}

export default function ProjectMechanics({ project }) {
  // Skip als er geen mechanics zijn
  if (!project.mechanics || project.mechanics.length === 0) {
    return null;
  }

  return (
    <div className="mx-4">
      <h2 className="text-xl font-semibold text-(--text) mb-4">Code Highlights <span className="font-mono text-sm text-(--accent) ml-2">{"</>"}</span></h2>

      {project.mechanics.map((m, i) => {
        const { lang, file } = codeFile(m.code, m.file, m.language);
        return (
        <div key={i} className="flex flex-col gap-4 border-b border-(--bordercolor) pb-4 mb-4">
          {/* Title + Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-(--text)">{m.subtitle}</h3>
            <p className="leading-relaxed text-(--muted)">{m.description}</p>
          </div>

          {/* Code + Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-[65%_35%] gap-4">
            {/* Code block with syntax highlighting */}
            <div className="h-120 flex flex-col rounded-lg border border-(--bordercolor) overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-(--surface) border-b border-(--bordercolor) shrink-0">
                <span className="w-3 h-3 rounded-full bg-(--accent)" />
                <span className="w-3 h-3 rounded-full border border-(--muted)" />
                <span className="w-3 h-3 rounded-full border border-(--muted)" />
                <span className="ml-3 text-sm text-(--muted) font-mono truncate">{file}</span>
              </div>
              <div className="flex-1 overflow-auto">
              <SyntaxHighlighter
                language={lang}
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  borderRadius: 0,
                  fontSize: "1rem",
                  height: "100%",
                }}
                showLineNumbers={true}>
                {m.code}
              </SyntaxHighlighter>
              </div>
            </div>

            {/* Preview image */}
            {m.image && (
              <a href={m.image} target="_blank" rel="noopener noreferrer">
                <img
                  src={m.image}
                  alt={m.subtitle}
                  className="w-full h-100 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                />
              </a>
            )}
          </div>
        </div>
        );
      })}
    </div>
  );
}