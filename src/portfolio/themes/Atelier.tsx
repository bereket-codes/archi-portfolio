import { ArrowUpRight, Mail } from "lucide-react";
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
 * THEME 02 — ATELIER
 * An architectural magazine: masthead, serif display, asymmetric features and
 * long-form captions. Projects are treated as articles, not cards.
 */
export function AtelierTheme({ portfolio, config, projects }: ThemeProps) {
  const { openGallery } = useThemeActions();
  const heading = fontClass(config.headingFont);
  const hero = projects[0];
  const issue = new Date(portfolio.updatedAt).getFullYear();

  return (
    <div className="min-h-screen">
      <header className="border-b border-pf-line">
        {config.navigation === "masthead" ? (
          <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-pf-line py-5">
              <a href="#top" className={cn(heading, "text-[clamp(1.5rem,3vw,2.4rem)] font-medium leading-none tracking-[-0.02em]")}>
                {portfolio.name}
              </a>
              <p className="font-display text-[9.5px] uppercase tracking-[0.26em] text-pf-muted">
                Atelier · Portfolio · Issue {String(issue).slice(-2)}
              </p>
              <nav aria-label="Portfolio" className="flex items-center gap-6">
                {[
                  { href: "#work", label: "Features" },
                  { href: "#profile", label: "Profile" },
                  { href: "#contact", label: "Colophon" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-display text-[10px] uppercase tracking-[0.2em] text-pf-text/70 transition-colors hover:text-pf-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-14">
            <a href="#top" className={cn(heading, "text-[18px] font-medium")}>
              {portfolio.name}
            </a>
            <nav className="flex items-center gap-6 font-display text-[10px] uppercase tracking-[0.2em] text-pf-muted">
              <a href="#work" className="hover:text-pf-accent">Features</a>
              <a href="#profile" className="hover:text-pf-accent">Profile</a>
              <a href="#contact" className="hover:text-pf-accent">Colophon</a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 sm:px-10 sm:pt-16 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionLabel>The portfolio of</SectionLabel>
              <h1
                className={cn(
                  heading,
                  "mt-5 text-[length:var(--pf-display)] font-normal leading-[0.92] tracking-[-0.03em]",
                )}
              >
                {portfolio.name}
              </h1>
              <p className={cn(heading, "mt-4 text-[clamp(1.05rem,1.7vw,1.45rem)] italic leading-snug text-pf-accent")}>
                {portfolio.title}
              </p>
              {portfolio.about ? (
                <div className="mt-8 border-t border-pf-line pt-6">
                  <p className="text-[14px] leading-[1.9] text-pf-text/70 first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:text-[58px] first-letter:leading-[0.78] first-letter:text-pf-accent">
                    {portfolio.about}
                  </p>
                </div>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[9.5px] uppercase tracking-[0.2em] text-pf-muted">
                {[portfolio.university.split(",")[0].trim(), portfolio.level, portfolio.location.split(",")[0].trim()]
                  .filter(Boolean)
                  .flatMap((item, index) =>
                    index === 0
                      ? [<span key={`meta-${index}`}>{item}</span>]
                      : [
                          <span key={`rule-${index}`} className="h-px w-8 bg-pf-line" />,
                          <span key={`meta-${index}`}>{item}</span>,
                        ],
                  )}
              </div>
            </div>

            <div className="lg:col-span-7">
              {portfolio.cover ? (
                <figure className="group relative">
                  <button
                    type="button"
                    onClick={() => hero && openGallery(hero, 0)}
                    className="block w-full text-left"
                    aria-label={hero ? `Open ${hero.title} images` : undefined}
                  >
                    <ThemeImage
                      src={portfolio.cover}
                      alt={`${portfolio.name} — portfolio cover`}
                      className="aspect-[4/5] w-full sm:aspect-[5/6]"
                      priority
                    />
                  </button>
                  <figcaption className="mt-4 flex items-start justify-between gap-6 border-t border-pf-line pt-3">
                    <span className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">
                      Cover — {hero ? hero.title : portfolio.specializations[0] ?? "Selected work"}
                    </span>
                    <span className="max-w-[220px] text-right font-display text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-pf-muted">
                      {portfolio.location.split(",")[0].trim() || portfolio.name}
                    </span>
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </section>

        <section id="work" className="mt-16 scroll-mt-20 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1280px] px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
            <div className="flex items-end justify-between gap-6 border-b border-pf-line pb-5">
              <h2 className={cn(heading, "text-[length:var(--pf-h2)] font-normal tracking-[-0.02em]")}>
                Selected features
              </h2>
              <p className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">
                {String(projects.length).padStart(2, "0")} projects
              </p>
            </div>

            {projects.length === 0 ? (
              <EmptyWork
                className="mt-12"
                message="This issue is still at the printer. The student has not published projects yet."
              />
            ) : config.gallery === "spread" ? (
              <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2">
                {projects.map((project, index) => (
                  <article key={project.id} className={cn("group", index % 2 === 1 && "sm:mt-12")}>
                    <button type="button" onClick={() => openGallery(project, 0)} className="block w-full text-left">
                      <ThemeImage
                        src={project.cover}
                        alt={project.title}
                        className={cn("w-full", index % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}
                      />
                    </button>
                    <p className="mt-4 font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-accent">
                      No. {String(index + 1).padStart(2, "0")} — {project.category}
                    </p>
                    <h3 className={cn(heading, "mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)] font-normal leading-tight")}>
                      {project.title}
                    </h3>
                    <p className={cn(heading, "mt-2 text-[14px] italic leading-relaxed text-pf-text/65")}>
                      {project.summary}
                    </p>
                    <ProjectMeta project={project} className="mt-3" separator="/" />
                  </article>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-pf-line">
                {projects.map((project, index) => (
                  <article key={project.id} className="group grid gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                    <div className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}>
                      <button
                        type="button"
                        onClick={() => openGallery(project, 0)}
                        className="block w-full text-left"
                        aria-label={`Open ${project.title} images`}
                      >
                        <ThemeImage
                          src={project.cover}
                          alt={project.title}
                          className={cn("w-full", index % 2 === 0 ? "aspect-[3/2]" : "aspect-[16/10]")}
                          priority={index === 0}
                        />
                      </button>
                    </div>
                    <div className={cn("flex flex-col lg:col-span-5", index % 2 === 1 && "lg:order-1")}>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-display text-[9.5px] uppercase tracking-[0.24em] text-pf-accent">
                          Feature {String(index + 1).padStart(2, "0")}
                        </p>
                        <span className="font-display text-[10px] tabular-nums text-pf-muted">{project.year}</span>
                      </div>
                      <h3 className={cn(heading, "mt-3 text-[clamp(1.6rem,2.8vw,2.4rem)] font-normal leading-[1.05]")}>
                        {project.title}
                      </h3>
                      <p className={cn(heading, "mt-4 text-[15px] italic leading-relaxed text-pf-accent/90")}>
                        {project.summary}
                      </p>
                      <p className="mt-4 text-[13px] leading-[1.85] text-pf-text/65">{project.description}</p>
                      {project.concept ? (
                        <blockquote className="mt-5 border-l border-pf-accent pl-4">
                          <p className="font-display text-[9px] uppercase tracking-[0.22em] text-pf-muted">Concept</p>
                          <p className={cn(heading, "mt-1.5 text-[14px] italic leading-relaxed text-pf-text/75")}>
                            {project.concept}
                          </p>
                        </blockquote>
                      ) : null}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-pf-line pt-4">
                        <ProjectMeta project={project} className="max-w-sm" separator="/" />
                        <button
                          type="button"
                          onClick={() => openGallery(project, 0)}
                          className="inline-flex shrink-0 items-center gap-1.5 font-display text-[9.5px] uppercase tracking-[0.2em] text-pf-accent hover:opacity-70"
                        >
                          {projectImages(project).length} plates
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="profile" className="scroll-mt-20 border-t border-pf-line bg-pf-surface/50">
          <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-5">
              <SectionLabel>Biography</SectionLabel>
              <h2 className={cn(heading, "mt-4 text-[length:var(--pf-h2)] font-normal leading-tight")}>
                {portfolio.name.split(" ")[0]} in practice
              </h2>
              <p className="mt-5 text-[13.5px] leading-[1.9] text-pf-text/65">{portfolio.about}</p>
              <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
                {portfolio.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border-b border-pf-line pb-1 font-display text-[10px] uppercase tracking-[0.14em] text-pf-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className={cn(heading, "border-b border-pf-line pb-3 text-[18px] italic")}>Education</h3>
                <ul className="mt-4 space-y-5">
                  {portfolio.education.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.education.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[15px] leading-snug")}>{entry.program}</p>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.institution}</p>
                      <p className="mt-1 font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={cn(heading, "border-b border-pf-line pb-3 text-[18px] italic")}>Experience</h3>
                <ul className="mt-4 space-y-5">
                  {portfolio.experience.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.experience.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[15px] leading-snug")}>{entry.role}</p>
                      <p className="mt-1 text-[11.5px] text-pf-muted">{entry.organization}</p>
                      <p className="mt-1 font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-20 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1280px] px-6 py-16 sm:px-10 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <SectionLabel>Colophon</SectionLabel>
                <h2 className={cn(heading, "mt-4 text-[length:var(--pf-h2)] font-normal leading-tight")}>
                  Correspondence
                </h2>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-pf-text/60">
                  For studios, commissions and collaborations, write directly. The full contact sheet is published by
                  the student.
                </p>
                {portfolio.contact.email ? (
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className={cn(
                      heading,
                      "mt-6 inline-flex items-center gap-3 border-b border-pf-accent pb-1 text-[clamp(1.2rem,2vw,1.7rem)] italic text-pf-accent hover:opacity-70",
                    )}
                  >
                    <Mail className="h-4 w-4" />
                    {portfolio.contact.email}
                  </a>
                ) : null}
                <ShareActions className="mt-8" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">Contact</p>
                  <ContactLinks portfolio={portfolio} className="mt-4 text-pf-text/70" includeLocation />
                </div>
                <div>
                  <p className="font-display text-[9.5px] uppercase tracking-[0.22em] text-pf-muted">Studio</p>
                  <p className="mt-4 text-[12.5px] leading-relaxed text-pf-text/60">
                    {portfolio.university}
                    <br />
                    {portfolio.location}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-14 flex flex-wrap items-baseline justify-between gap-3 border-t border-pf-line pt-5">
              <span className={cn(heading, "text-[13px] italic text-pf-muted")}>
                {portfolio.name} — portfolio, {issue}
              </span>
              <span className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-muted">Published with Archi</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
