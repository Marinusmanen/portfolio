// Nederlandse JSON blijft de basis. Bij "en" worden alleen de vertaalde
// velden (uit het overlay-bestand van DAT projectbestand) eroverheen gelegd.
// Code, afbeeldingen, links en tags blijven ongewijzigd.
export function localizeProject(project, lang, overlay) {
  if (lang !== "en") return project;

  const en = overlay?.[project.id];
  if (!en) return project; // geen vertaling? gewoon Nederlands tonen

  return {
    ...project,
    ...en,
    mechanics: project.mechanics?.map((m, i) => ({
      ...m,
      ...(en.mechanics?.[i] ?? {}),
    })),
  };
}
