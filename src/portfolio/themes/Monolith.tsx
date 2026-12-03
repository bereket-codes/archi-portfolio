import { useMemo, useState } from "react";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { fontClass } from "../config";
import {
  ContactLinks,
  EmptyWork,
  ProjectMeta,
  SectionLabel,
  ShareActions,
  ThemeImage,
  projectImages,
  useThemeActions,
  type ThemeProps,
} from "../shared";

/**
 * THEME 03 — MONOLITH
 * A structured archive: an index bar with real category filters, technical
 * metadata and numbered projects. Density and order over atmosphere.
 */
export function MonolithTheme({ portfolio, config, projects }: ThemeProps) {
  const { openGallery, downloadCv } = useThemeActions();
  const heading = fontClass(config.headingFont);
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [projects],
  );
  const visible = category === "all" ? projects : projects.filter((project) => project.category === category);

  const meta = [
    { label: "University", value: portfolio.university || "—" },
    { label: "Degree", value: portfolio.level },
    { label: "Graduation", value: String(portfolio.graduationYear) },
    { label: "Location", value: portfolio.location || "—" },
    { label: "Disciplines", value: portfolio.specializations.join(", ") || "—" },
    { label: "Software", value: portfolio.software.join(", ") || "—" },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-pf-line">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-6 py-4 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-[9px] uppercase tracking-[0.28em] text-pf-accent">Archive</span>
            <a href="#top" className={cn(heading, "text-[15px] font-medium tracking-[-0.01em]")}>
              {portfolio.name}
            </a>
          </div>
          {config.navigation === "index" ? (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted">
                {String(projects.length).padStart(2, "0")} entries
              </span>
              <span className="hidden h-3 w-px bg-pf-line sm:block" />
              <nav aria-label="Portfolio" className="flex items-center gap-5">
                {[
                  { href: "#index", label: "Index" },
                  { href: "#record", label: "Record" },
                  { href: "#contact", label: "Contact" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-text/70 transition-colors hover:text-pf-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ) : (
            <nav aria-label="Portfolio" className="flex items-center gap-5">
              <a href="#index" className="font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted hover:text-pf-accent">Index</a>
              <a href="#record" className="font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted hover:text-pf-accent">Record</a>
              <a href="#contact" className="font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted hover:text-pf-accent">Contact</a>
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        <section className="mx-auto w-full max-w-[1400px] px-6 pb-12 pt-12 sm:px-10 sm:pt-16 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <SectionLabel>Architectural record / {portfolio.graduationYear}</SectionLabel>
              <h1
                className={cn(
                  heading,
                  "mt-5 text-[length:var(--pf-display)] font-medium uppercase leading-[0.9] tracking-[-0.04em]",
                )}
              >
                {portfolio.name}
              </h1>
              <p className="mt-5 max-w-lg text-[14px] leading-[1.8] text-pf-text/65">{portfolio.title}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {portfolio.contact.email ? (
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="inline-flex items-center gap-2 bg-pf-accent px-4 py-2.5 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-pf-bg transition-opacity hover:opacity-85"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Enquire
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={downloadCv}
                  className="inline-flex items-center gap-2 border border-pf-line px-4 py-2.5 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-pf-text transition-colors hover:border-pf-accent hover:text-pf-accent"
                >
                  <Download className="h-3.5 w-3.5" />
                  CV
                </button>
              </div>
            </div>

            <dl className="divide-y divide-pf-line border-y border-pf-line">
              {meta.map((row) => (
                <div key={row.label} className="grid grid-cols-[110px_1fr] gap-4 py-3">
                  <dt className="font-display text-[9px] uppercase tracking-[0.18em] text-pf-muted">{row.label}</dt>
                  <dd className="text-[12.5px] leading-relaxed text-pf-text/75">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="index" className="scroll-mt-24 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <div className="flex flex-col justify-between gap-6 border-b border-pf-line pb-4 sm:flex-row sm:items-end">
              <div>
                <SectionLabel>Project index</SectionLabel>
                <h2 className={cn(heading, "mt-2 text-[length:var(--pf-h2)] font-medium uppercase tracking-[-0.02em]")}>
                  Work
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["all", ...categories].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className={cn(
                      "border px-2.5 py-1.5 font-display text-[9px] uppercase tracking-[0.16em] transition-colors",
                      category === item
                        ? "border-pf-accent bg-pf-accent text-pf-bg"
                        : "border-pf-line text-pf-muted hover:border-pf-text/40 hover:text-pf-text",
                    )}
                  >
                    {item === "all" ? "All" : item}
                  </button>
                ))}
              </div>
            </div>

            {projects.length === 0 ? (
              <EmptyWork className="mt-8" message="The archive has no published entries yet." />
            ) : config.gallery === "grid" ? (
              <div className="mt-8 grid gap-px bg-pf-line sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((project) => {
                  const index = projects.indexOf(project);
                  return (
                    <article key={project.id} className="group bg-pf-bg p-4">
                      <button
                        type="button"
                        onClick={() => openGallery(project, 0)}
                        className="block w-full text-left"
                        aria-label={`Open ${project.title} images`}
                      >
                        <ThemeImage src={project.cover} alt={project.title} className="aspect-[4/3] w-full" />
                        <div className="mt-4 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-[9px] uppercase tracking-[0.18em] text-pf-accent">
                              {String(index + 1).padStart(3, "0")} / {project.category}
                            </p>
                            <h3 className={cn(heading, "mt-1.5 text-[15px] font-medium leading-snug")}>{project.title}</h3>
                            <p className="mt-1 text-[11px] text-pf-muted">
                              {project.year}
                              {project.location ? ` · ${project.location}` : ""}
                            </p>
                          </div>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-pf-muted transition-colors group-hover:text-pf-accent" />
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-2">
                {visible.length === 0 ? (
                  <p className="py-12 text-center text-[12.5px] text-pf-muted">No entries in this category.</p>
                ) : null}
                {visible.map((project) => {
                  const index = projects.indexOf(project);
                  return (
                    <article key={project.id} className="group border-b border-pf-line">
                      <button
                        type="button"
                        onClick={() => openGallery(project, 0)}
                        className="grid w-full grid-cols-[1fr_auto] items-center gap-4 py-4 text-left transition-colors hover:bg-pf-surface/50 sm:grid-cols-[56px_120px_1fr_auto_auto] sm:gap-6"
                        aria-label={`Open ${project.title} images`}
                      >
                        <span className="hidden font-display text-[11px] tabular-nums tracking-[0.1em] text-pf-accent sm:block">
                          {String(index + 1).padStart(3, "0")}
                        </span>
                        <ThemeImage
                          src={project.cover}
                          alt=""
                          className="hidden aspect-[4/3] w-[120px] sm:block"
                          hover={false}
                        />
                        <div className="min-w-0">
                          <h3 className={cn(heading, "text-[16px] font-medium leading-snug")}>{project.title}</h3>
                          <ProjectMeta project={project} className="mt-1.5" separator="/" />
                        </div>
                        <div className="hidden text-right sm:block">
                          <p className="font-display text-[10px] uppercase tracking-[0.14em] text-pf-muted">
                            {project.category}
                          </p>
                          <p className="mt-1 font-display text-[11px] tabular-nums text-pf-text/60">{project.year}</p>
                        </div>
                        <span className="flex items-center gap-2 font-display text-[9.5px] uppercase tracking-[0.16em] text-pf-muted">
                          {projectImages(project).length} img
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section id="record" className="scroll-mt-24 border-t border-pf-line">
          <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-14">
            <div>
              <SectionLabel>Statement</SectionLabel>
              {portfolio.about ? (
                <p className="mt-4 max-w-xl text-[14px] leading-[1.9] text-pf-text/70">{portfolio.about}</p>
              ) : null}
              <div className="mt-8">
                <p className="font-display text-[9px] uppercase tracking-[0.2em] text-pf-muted">Skills</p>
                <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
                  {portfolio.skills.map((skill) => (
                    <span key={skill} className="border-b border-pf-line pb-1.5 text-[12px] text-pf-text/70">
                      {skill}
                    </span>
                  ))}
                  {portfolio.skills.length === 0 ? <span className="text-[12px] text-pf-muted">—</span> : null}
                </div>
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <SectionLabel>Education</SectionLabel>
                <ul className="mt-4 divide-y divide-pf-line">
                  {portfolio.education.length === 0 ? <li className="py-2 text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.education.map((entry) => (
                    <li key={entry.id} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className={cn(heading, "text-[13px] font-medium leading-snug")}>{entry.program}</p>
                        <span className="shrink-0 font-display text-[10px] tabular-nums text-pf-muted">
                          {entry.startYear}–{entry.endYear ?? "now"}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.institution}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionLabel>Experience</SectionLabel>
                <ul className="mt-4 divide-y divide-pf-line">
                  {portfolio.experience.length === 0 ? <li className="py-2 text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.experience.map((entry) => (
                    <li key={entry.id} className="py-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className={cn(heading, "text-[13px] font-medium leading-snug")}>{entry.role}</p>
                        <span className="shrink-0 font-display text-[10px] tabular-nums text-pf-muted">
                          {entry.startYear}–{entry.endYear ?? "now"}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.organization}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-24 border-t border-pf-line bg-pf-surface/60">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-14 sm:px-10 lg:px-14">
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
              <div>
                <SectionLabel>Contact record</SectionLabel>
                <h2 className={cn(heading, "mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium uppercase leading-tight")}>
                  Available for work
                </h2>
                <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-pf-text/60">
                  Direct enquiries only. Include the role, studio or commission in your message.
                </p>
                <ShareActions className="mt-6" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <ContactLinks portfolio={portfolio} className="text-pf-text/75" />
                </div>
                <div className="font-display text-[10px] uppercase leading-loose tracking-[0.14em] text-pf-muted">
                  {portfolio.name}
                  <br />
                  {portfolio.university}
                  <br />
                  {portfolio.location}
                </div>
              </div>
            </div>
            <p className="mt-12 border-t border-pf-line pt-4 font-display text-[9px] uppercase tracking-[0.22em] text-pf-muted">
              Archi archive — record updated {new Date(portfolio.updatedAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
