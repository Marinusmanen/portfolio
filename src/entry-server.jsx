import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "./components/Language.jsx";
import AppRoutes from "./AppRoutes";
import projectData from "./data/projectdata.json";
import projectDataEigen from "./data/projectdata_eigen.json";

// Alle pagina's die bij het bouwen als losse HTML worden weggeschreven.
// Nieuwe projecten komen er automatisch bij.
export const routes = [
  "/",
  "/about",
  "/projects",
  "/contact",
  ...[...projectData.projects, ...projectDataEigen.projects].map((p) => `/projects/${p.id}`),
];

export function render(url) {
  return renderToString(
    <HelmetProvider>
      <LanguageProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </LanguageProvider>
    </HelmetProvider>
  );
}
