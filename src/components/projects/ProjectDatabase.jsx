import { useContext, useMemo, useState } from "react";
import { LanguageContext } from "../Language";

/* ------------------------------------------------------------------ */
/*  ProjectDatabase                                                    */
/*  Shows a database schema on a project page, without a running       */
/*  database: tables + columns + relations come from project.database  */
/*  in the JSON. Click / hover a table to light up its relations.      */
/*                                                                     */
/*  project.database = {                                               */
/*    engine: "PostgreSQL + Prisma",                                   */
/*    tables: [{ name, note, columns: [{ name, type, key, ref,         */
/*               nullable }] }],   key: "pk" | "fk" | "unique"         */
/*    flow: [{ title, text }],                                         */
/*    migrations: [{ date, name }]                                     */
/*  }                                                                  */
/* ------------------------------------------------------------------ */

function KeyBadge({ kind }) {
  const styles = {
    pk: "bg-(--accent) text-(--accent-text)",
    fk: "border border-(--accent) text-(--accent)",
    unique: "border border-(--muted) text-(--muted)",
  };
  const label = { pk: "PK", fk: "FK", unique: "UQ" }[kind];
  if (!label) return <span className="w-7 shrink-0" />;
  return (
    <span className={`w-7 shrink-0 text-center rounded text-[10px] leading-4 font-bold ${styles[kind]}`}>
      {label}
    </span>
  );
}

function TableCard({ table, state, onSelect, onHover, refLabel }) {
  // state: "selected" | "related" | "dim" | "normal"
  const look = {
    selected: "border-(--accent) shadow-(--shadow-lg)",
    related: "border-(--accent)/60",
    dim: "border-(--bordercolor) opacity-40",
    normal: "border-(--bordercolor) hover:border-(--accent)/60",
  }[state];

  return (
    <button
      type="button"
      onClick={() => onSelect(table.name)}
      onMouseEnter={() => onHover(table.name)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(table.name)}
      onBlur={() => onHover(null)}
      aria-pressed={state === "selected"}
      className={`text-left bg-(--surface) rounded-lg border overflow-hidden transition-all duration-200 ${look}`}
    >
      {/* Table name */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-(--bordercolor) bg-(--bg)/60">
        <span className={`w-2.5 h-2.5 rounded-full ${state === "selected" || state === "related" ? "bg-(--accent)" : "border border-(--muted)"}`} />
        <span className="font-mono font-semibold text-(--text)">{table.name}</span>
      </div>

      {/* Columns */}
      <ul className="px-3 py-2 font-mono text-xs sm:text-sm">
        {table.columns.map((c) => (
          <li key={c.name} className="flex items-center gap-2 py-0.5">
            <KeyBadge kind={c.key} />
            <span className="text-(--text) truncate">{c.name}</span>
            <span className="ml-auto text-(--muted) whitespace-nowrap">
              {c.type}
              {c.nullable && "?"}
            </span>
          </li>
        ))}
      </ul>

      {/* Relations to other tables */}
      {table.columns.some((c) => c.ref) && (
        <p className="px-4 pb-2 font-mono text-[11px] text-(--accent)/80">
          {table.columns
            .filter((c) => c.ref)
            .map((c) => `${refLabel} ${c.ref}`)
            .join(" · ")}
        </p>
      )}
    </button>
  );
}

export default function ProjectDatabase({ project }) {
  const { t } = useContext(LanguageContext);
  const db = project.database;
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  // Relations in both directions: GameSession -> Player, and Player <- GameSession
  const related = useMemo(() => {
    const map = {};
    for (const table of db?.tables ?? []) {
      map[table.name] ??= new Set();
      for (const c of table.columns) {
        if (!c.ref) continue;
        map[table.name].add(c.ref);
        (map[c.ref] ??= new Set()).add(table.name);
      }
    }
    return map;
  }, [db]);

  if (!db?.tables?.length) return null;

  const focus = hovered ?? selected;
  const stateOf = (name) => {
    if (!focus) return "normal";
    if (name === focus) return "selected";
    if (related[focus]?.has(name)) return "related";
    return "dim";
  };
  const focusTable = db.tables.find((tb) => tb.name === focus);

  return (
    <section className="mx-4 mt-8">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
        <h2 className="text-xl font-semibold text-(--text)">{t("project.database.title")}</h2>
        {db.engine && <span className="font-mono text-sm text-(--accent)">{db.engine}</span>}
      </div>
      <p className="text-(--muted) mb-6">{t("project.database.hint")}</p>

      {/* Schema */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {db.tables.map((table) => (
          <TableCard
            key={table.name}
            table={table}
            state={stateOf(table.name)}
            onSelect={(name) => setSelected((cur) => (cur === name ? null : name))}
            onHover={setHovered}
            refLabel="→"
          />
        ))}
      </div>

      {/* Uitleg van de gekozen tabel */}
      <div className="mt-4 min-h-14 rounded-lg border border-dashed border-(--bordercolor) px-4 py-3 font-mono text-sm" aria-live="polite">
        {focusTable ? (
          <p>
            <span className="text-(--accent)">{`// ${focusTable.name}: `}</span>
            <span className="text-(--muted)">{focusTable.note}</span>
          </p>
        ) : (
          <p className="text-(--muted)">{`// ${t("project.database.pick")}`}</p>
        )}
      </div>

      {/* Flow: hoe een ronde door de database gaat */}
      {db.flow?.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-(--text) mb-4">{t("project.database.flowTitle")}</h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {db.flow.map((step, i) => (
              <li key={step.title} className="relative bg-(--surface) rounded-lg border border-(--bordercolor) p-4">
                <span className="font-mono text-sm text-(--accent)">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="font-semibold text-(--text) mt-1 mb-1">{step.title}</h4>
                <p className="text-sm text-(--muted)">{step.text}</p>
                {step.code && (
                  <code className="mt-3 block font-mono text-xs text-(--accent-hover) break-all">{step.code}</code>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Migraties */}
      {db.migrations?.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-(--text) mb-1">{t("project.database.migrationsTitle")}</h3>
          <p className="text-sm text-(--muted) mb-4">{t("project.database.migrationsText")}</p>
          <ol className="border-l-2 border-(--bordercolor) ml-2 space-y-3 font-mono text-sm">
            {db.migrations.map((m) => (
              <li key={m.name} className="relative pl-5">
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-(--accent)" />
                <span className="text-(--muted)">{m.date}</span>
                <span className="ml-3 text-(--text)">{m.name}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
