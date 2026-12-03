import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { fontClass } from "../config";
import {
  ContactLinks,
  EmptyWork,
  ProjectCaption,
  SectionLabel,
  ShareActions,
  ThemeImage,
  projectImages,
  useThemeActions,
  type ThemeProps,
} from "../shared";

/**
 * THEME 01 — OBSIDIAN
 * Minimal architectural luxury: one vertical rhythm, very large plates of
 * work, restrained accent, no decoration that is not the drawing.
 */
export function ObsidianTheme({ portfolio, config, projects }: ThemeProps) {
  const { openGallery } = useThemeActions();
  const heading = fontClass(config.headingFont);
  const hero = projects[0];
  const centered = config.navigation === "centered";

  return (
    <div className="min-h-screen">
      <header className="border-b border-pf-line">
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1360px] flex-col gap-3 px-6 py-4 sm:px-10 lg:px-14",
            centered ? "items-center text-center" : "sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <a href="#top" className={cn("font-display text-[11px] uppercase tracking-[0.3em] text-pf-text", heading)}>
            {portfolio.name}
          </a>
          <nav aria-label="Portfolio" className="flex items-center gap-6">
            {[
              { href: "#work", label: "Work" },
              { href: "#profile", label: "Profile" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[10px] uppercase tracking-[0.22em] text-pf-muted transition-colors hover:text-pf-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto w-full max-w-[1360px] px-6 pb-14 pt-14 sm:px-10 sm:pt-20 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div>
              <SectionLabel>
                Portfolio — {portfolio.level} · {portfolio.graduationYear}
              </SectionLabel>
              <h1
                className={cn(
                  heading,
                  "mt-6 text-[length:var(--pf-display)] font-medium leading-[0.92] tracking-[-0.035em] text-pf-text",
                )}
              >
                {portfolio.name}
              </h1>
              <p className={cn(heading, "mt-5 max-w-xl text-[clamp(1rem,1.6vw,1.3rem)] font-light leading-snug text-pf-text/70")}>
                {portfolio.title}
              </p>
            </div>
            <div className="lg:pb-1">
              {portfolio.about ? (
                <p className="max-w-md text-[13.5px] leading-[1.85] text-pf-text/60">{portfolio.about}</p>
              ) : null}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                {portfolio.contact.email ? (
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="inline-flex items-center gap-2 border-b border-pf-accent pb-1 font-display text-[10.5px] uppercase tracking-[0.2em] text-pf-accent transition-opacity hover:opacity-70"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Get in touch
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : null}
                <p className="font-display text-[10.5px] uppercase tracking-[0.18em] text-pf-muted">
                  {portfolio.university.split(",")[0]}
                  {portfolio.location ? ` · ${portfolio.location.split(",")[0]}` : ""}
                </p>
              </div>
            </div>
          </div>

          {portfolio.cover ? (
            <figure className="mt-12 sm:mt-16">
              <button
                type="button"
                disabled={!hero}
                onClick={() => hero && openGallery(hero, 0)}
                className="group relative block w-full overflow-hidden bg-pf-surface text-left disabled:cursor-default"
                aria-label={hero ? `Open ${hero.title} images` : undefined}
              >
                <ThemeImage
                  src={portfolio.cover}
                  alt={`${portfolio.name} — portfolio cover`}
                  className="aspect-[16/10] w-full sm:aspect-[21/9]"
                  priority
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-pf-bg/85 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="font-display text-[10px] uppercase tracking-[0.22em] text-pf-text">
                    {hero ? hero.title : "Selected work"}
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-[0.22em] text-pf-accent">
                    View plate ↗
                  </span>
                </span>
              </button>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 font-display text-[10px] uppercase tracking-[0.2em] text-pf-muted">
                <span>{hero ? hero.category : "Portfolio"}</span>
                <span>
                  {projects.length} {projects.length === 1 ? "project" : "projects"} · {portfolio.graduationYear}
                </span>
              </figcaption>
            </figure>
          ) : null}
        </section>

        <section id="work" className="scroll-mt-24 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1360px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SectionLabel>Selected work</SectionLabel>
                <h2 className={cn(heading, "mt-3 text-[length:var(--pf-h2)] font-medium tracking-[-0.02em]")}>
                  Projects
                </h2>
              </div>
              <p className="max-w-xs text-[12.5px] leading-relaxed text-pf-muted">
                {String(projects.length).padStart(2, "0")} plates · click any image to view it full screen.
              </p>
            </div>

            {projects.length === 0 ? (
              <EmptyWork
                className="mt-10"
                message="The drawings and models for this portfolio are being prepared. Check back soon."
              />
            ) : config.gallery === "grid" ? (
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
                {projects.map((project, index) => (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() => openGallery(project, 0)}
                      className="block w-full text-left"
                      aria-label={`Open ${project.title} images`}
                    >
                      <ThemeImage
                        src={project.cover}
                        alt={project.title}
                        className="aspect-[4/3] w-full"
                        priority={index < 2}
                      />
                    </button>
                    <ProjectCaption project={project} index={index} headingClassName={heading} className="mt-4" showDescription />
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-14 space-y-24">
                {projects.map((project, index) => (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() => openGallery(project, 0)}
                      className="block w-full text-left"
                      aria-label={`Open ${project.title} images`}
                    >
                      <ThemeImage
                        src={project.cover}
                        alt={project.title}
                        className={cn("w-full", index % 2 === 0 ? "aspect-[16/9]" : "aspect-[3/2]")}
                        priority={index === 0}
                      />
                    </button>

                    <div className="mt-5 grid gap-6 border-b border-pf-line pb-10 sm:grid-cols-[1fr_1.1fr] sm:gap-12">
                      <div className="flex items-start justify-between gap-6">
                        <ProjectCaption project={project} index={index} headingClassName={heading} className="max-w-lg" />
                        <span className="shrink-0 font-display text-[11px] tabular-nums text-pf-muted">
                          {project.year}
                        </span>
                      </div>
                      <div className="flex flex-col justify-between gap-5">
                        <p className="text-[13px] leading-[1.8] text-pf-text/60">{project.description}</p>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tools.slice(0, 6).map((tool) => (
                              <span
                                key={tool}
                                className="border border-pf-line px-2 py-1 font-display text-[9.5px] uppercase tracking-[0.16em] text-pf-muted"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openGallery(project, 0)}
                            className="inline-flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-pf-accent hover:opacity-70"
                          >
                            {projectImages(project).length} images
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="profile" className="scroll-mt-24 border-t border-pf-line bg-pf-surface/60">
          <div className="mx-auto grid w-full max-w-[1360px] gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-14">
            <div>
              <SectionLabel>Profile</SectionLabel>
              <h2 className={cn(heading, "mt-3 text-[length:var(--pf-h2)] font-medium tracking-[-0.02em]")}>
                About the practice
              </h2>
              {portfolio.about ? (
                <p className="mt-6 max-w-md text-[14px] leading-[1.9] text-pf-text/65">{portfolio.about}</p>
              ) : null}
              <div className="mt-8">
                <p className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">Disciplines</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {portfolio.specializations.map((item) => (
                    <span key={item} className="font-display text-[11px] uppercase tracking-[0.14em] text-pf-text/70">
                      {item}
                    </span>
                  ))}
                  {portfolio.specializations.length === 0 ? (
                    <span className="text-[11px] text-pf-muted">—</span>
                  ) : null}
                </div>
              </div>
              <div className="mt-6">
                <p className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">Software</p>
                <p className="mt-3 max-w-md text-[12.5px] leading-[1.9] text-pf-text/60">
                  {portfolio.software.join(" · ") || "—"}
                </p>
              </div>
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="border-b border-pf-line pb-3 font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">
                  Education
                </h3>
                <ul className="mt-5 space-y-6">
                  {portfolio.education.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.education.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[14px] font-medium leading-snug")}>{entry.program}</p>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.institution}</p>
                      <p className="mt-1 font-display text-[10px] uppercase tracking-[0.16em] text-pf-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </p>
                      {entry.detail ? (
                        <p className="mt-2 text-[12px] leading-relaxed text-pf-text/55">{entry.detail}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="border-b border-pf-line pb-3 font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">
                  Experience
                </h3>
                <ul className="mt-5 space-y-6">
                  {portfolio.experience.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.experience.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[14px] font-medium leading-snug")}>{entry.role}</p>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.organization}</p>
                      <p className="mt-1 font-display text-[10px] uppercase tracking-[0.16em] text-pf-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </p>
                      {entry.detail ? (
                        <p className="mt-2 text-[12px] leading-relaxed text-pf-text/55">{entry.detail}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-24 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1360px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2 className={cn(heading, "mt-4 text-[length:var(--pf-h2)] font-medium leading-[1.05]")}>
                  Let&apos;s build something
                  <br />
                  worth drawing.
                </h2>
                {portfolio.contact.email ? (
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="mt-7 inline-flex items-center gap-3 border-b border-pf-accent pb-1 font-display text-[13px] tracking-[0.06em] text-pf-accent hover:opacity-70"
                  >
                    {portfolio.contact.email}
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
              <div>
                <ContactLinks portfolio={portfolio} withIcons className="text-pf-text/70" />
                <ShareActions className="mt-6" />
              </div>
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-pf-line pt-5 font-display text-[9.5px] uppercase tracking-[0.2em] text-pf-muted">
              <span>
                {portfolio.name} · {portfolio.graduationYear}
              </span>
              <span>Portfolio published with Archi</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
