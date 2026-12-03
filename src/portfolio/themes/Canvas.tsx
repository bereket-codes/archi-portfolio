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
 * THEME 04 — CANVAS
 * The studio wall: overlapping images, tilted margin notes, irregular spans
 * and a type mix that behaves more like a poster than a page.
 */
export function CanvasTheme({ portfolio, config, projects }: ThemeProps) {
  const { openGallery } = useThemeActions();
  const heading = fontClass(config.headingFont);
  const hero = projects[0];
  const second = projects[1];
  // A new profile has no projects and no cover, so the plate has a fallback.
  const coverSrc = portfolio.cover || hero?.cover || "";

  return (
    <div className="min-h-screen">
      <header className="relative z-20">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-10 lg:px-14">
          <a href="#top" className="group inline-flex items-center gap-3">
            <span className="flex h-9 w-9 rotate-[-6deg] items-center justify-center bg-pf-accent font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-pf-bg transition-transform duration-500 group-hover:rotate-0">
              {portfolio.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </span>
            <span className={cn(heading, "text-[16px] leading-none")}>{portfolio.name}</span>
          </a>
          <nav aria-label="Portfolio" className="flex items-center gap-5">
            {[
              { href: "#work", label: "Work" },
              { href: "#about", label: "Notes" },
              { href: "#contact", label: "Say hello" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[10px] uppercase tracking-[0.2em] text-pf-muted transition-colors hover:text-pf-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative mx-auto w-full max-w-[1360px] px-6 pb-16 pt-6 sm:px-10 sm:pt-10 lg:px-14 lg:pb-24">
          <div className="relative">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
              <div className="relative z-10 lg:col-span-8">
                <SectionLabel>Portfolio · {portfolio.graduationYear}</SectionLabel>
                <h1
                  className={cn(
                    heading,
                    "mt-4 text-[length:var(--pf-display)] font-normal leading-[0.88] tracking-[-0.03em]",
                  )}
                >
                  <span className="block">{portfolio.name.split(" ")[0]}</span>
                  <span className="block pl-[6%] text-pf-accent">{portfolio.name.split(" ").slice(1).join(" ") || "Studio"}</span>
                </h1>
                {portfolio.title ? (
                  <p className="mt-5 max-w-sm text-[13px] leading-[1.85] text-pf-text/65">{portfolio.title}</p>
                ) : null}
              </div>

              <div className="relative lg:col-span-4 lg:pt-8">
                <span className="absolute -left-4 -top-4 h-16 w-16 rotate-12 border border-pf-accent/50" aria-hidden="true" />
                <p className="border-l border-pf-accent pl-4 font-display text-[10px] uppercase leading-loose tracking-[0.2em] text-pf-muted">
                  {portfolio.specializations.slice(0, 2).join(" / ") || "Architecture"}
                  <br />
                  {portfolio.location}
                  <br />
                  {portfolio.university.split(",")[0]}
                </p>
              </div>
            </div>

            <div className="relative mt-10 sm:mt-8">
              <div className="grid gap-4 sm:grid-cols-12">
                {coverSrc ? (
                <div className="group relative sm:col-span-8 sm:row-span-2">
                  <button
                    type="button"
                    onClick={() => hero && openGallery(hero, 0)}
                    className="block w-full text-left"
                    aria-label={hero ? `Open ${hero.title} images` : undefined}
                  >
                    <ThemeImage
                      src={coverSrc}
                      alt={`${portfolio.name} — portfolio cover`}
                      className="aspect-[4/5] w-full sm:aspect-[16/12]"
                      priority
                    />
                  </button>
                  <div className="mt-3 flex items-start justify-between gap-4">
                    <p className="font-display text-[9.5px] uppercase tracking-[0.2em] text-pf-muted">
                      {hero ? hero.title : "Cover"}
                    </p>
                    <p className="rotate-[-3deg] font-editorial text-[12px] italic text-pf-accent">the first move</p>
                  </div>
                </div>
                ) : null}

                {second ? (
                  <div className="group relative sm:col-span-4 sm:mt-14">
                    <button
                      type="button"
                      onClick={() => openGallery(second, 0)}
                      className="block w-full text-left"
                      aria-label={`Open ${second.title} images`}
                    >
                      <ThemeImage
                        src={second.cover}
                        alt={second.title}
                        className="aspect-[3/4] w-full"
                        imgClassName="rotate-[1.2deg]"
                      />
                    </button>
                    <p className="mt-3 font-display text-[9px] uppercase tracking-[0.18em] text-pf-muted">
                      {String(2).padStart(2, "0")} — {second.category}
                    </p>
                  </div>
                ) : null}

                {portfolio.about ? (
                  <div className="relative sm:col-span-4 sm:-mt-4">
                    <div className="border border-pf-line bg-pf-surface/70 p-5">
                      <p className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-accent">Statement</p>
                      <p className="mt-3 max-h-[210px] overflow-hidden text-[12.5px] leading-[1.8] text-pf-text/70">
                        {portfolio.about}
                      </p>
                      <a
                        href="#about"
                        className="mt-3 inline-flex items-center gap-1 font-display text-[9.5px] uppercase tracking-[0.18em] text-pf-accent hover:opacity-70"
                      >
                        Read on
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel>On the wall</SectionLabel>
                <h2 className={cn(heading, "mt-2 text-[length:var(--pf-h2)] font-normal leading-none")}>Selected work</h2>
              </div>
              <p className="font-display text-[9.5px] uppercase tracking-[0.2em] text-pf-muted">
                {String(projects.length).padStart(2, "0")} pieces
              </p>
            </div>

            {projects.length === 0 ? (
              <EmptyWork className="mt-10" message="The wall is being hung. Published work will appear here." />
            ) : config.gallery === "columns" ? (
              <div className="mt-12 columns-1 gap-8 sm:columns-2 [&>*]:mb-10 [&>*]:break-inside-avoid">
                {projects.map((project, index) => (
                  <article key={project.id} className="group">
                    <button type="button" onClick={() => openGallery(project, 0)} className="block w-full text-left">
                      <ThemeImage
                        src={project.cover}
                        alt={project.title}
                        className={cn("w-full", index % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}
                      />
                    </button>
                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className={cn(heading, "text-[clamp(1.1rem,1.8vw,1.45rem)] leading-tight")}>{project.title}</h3>
                      <span className="shrink-0 font-display text-[9px] uppercase tracking-[0.16em] text-pf-muted">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-pf-text/60">{project.summary}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-12">
                {projects.map((project, index) => {
                  const spans = ["sm:col-span-7", "sm:col-span-5 sm:mt-16", "sm:col-span-6", "sm:col-span-6 sm:mt-10"];
                  return (
                    <article key={project.id} className={cn("group", spans[index % spans.length])}>
                      <button
                        type="button"
                        onClick={() => openGallery(project, 0)}
                        className="block w-full text-left"
                        aria-label={`Open ${project.title} images`}
                      >
                        <div className={cn(index % 3 === 1 && "sm:rotate-[-1.2deg]")}>
                          <ThemeImage
                            src={project.cover}
                            alt={project.title}
                            className={cn("w-full", index % 2 === 0 ? "aspect-[5/4]" : "aspect-[4/3]")}
                            priority={index === 0}
                          />
                        </div>
                      </button>
                      <div className="mt-3 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="font-editorial text-[13px] italic text-pf-accent">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <h3 className={cn(heading, "text-[clamp(1.15rem,2vw,1.6rem)] leading-tight")}>{project.title}</h3>
                          </div>
                          <ProjectMeta project={project} className="mt-2" separator="—" />
                        </div>
                        <span className="shrink-0 -rotate-3 border border-pf-line px-2 py-1 font-display text-[9px] uppercase tracking-[0.14em] text-pf-muted">
                          {projectImages(project).length} img
                        </span>
                      </div>
                      <p className="mt-3 max-w-lg text-[13px] leading-[1.8] text-pf-text/60">{project.summary}</p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-pf-line">
          <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-14">
            <div className="relative">
              <span className="absolute -left-3 top-2 h-20 w-20 -rotate-6 border border-pf-line" aria-hidden="true" />
              <div className="relative">
                <SectionLabel>Notes from the studio</SectionLabel>
                <h2 className={cn(heading, "mt-3 text-[length:var(--pf-h2)] font-normal leading-[1.02]")}>
                  How the work
                  <br />
                  comes together
                </h2>
                <p className="mt-6 max-w-lg text-[14px] leading-[1.9] text-pf-text/70">{portfolio.about}</p>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                  {portfolio.skills.map((skill) => (
                    <span key={skill} className="font-display text-[9.5px] uppercase tracking-[0.16em] text-pf-muted">
                      + {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="border-t border-pf-line pt-4">
                <p className="font-editorial text-[15px] italic text-pf-accent">Education</p>
                <ul className="mt-4 space-y-4">
                  {portfolio.education.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.education.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[13.5px] leading-snug")}>{entry.program}</p>
                      <p className="mt-1 text-[11px] text-pf-muted">
                        {entry.institution} · {entry.startYear}–{entry.endYear ?? "now"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-pf-line pt-4">
                <p className="font-editorial text-[15px] italic text-pf-accent">Experience</p>
                <ul className="mt-4 space-y-4">
                  {portfolio.experience.length === 0 ? <li className="text-[12px] text-pf-muted">—</li> : null}
                  {portfolio.experience.map((entry) => (
                    <li key={entry.id}>
                      <p className={cn(heading, "text-[13.5px] leading-snug")}>{entry.role}</p>
                      <p className="mt-1 text-[11px] text-pf-muted">
                        {entry.organization} · {entry.startYear}–{entry.endYear ?? "now"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-20 border-t border-pf-line bg-pf-surface/50">
          <div className="mx-auto w-full max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14">
            <div className="flex flex-col gap-8">
              <SectionLabel>Say hello</SectionLabel>
              {portfolio.contact.email ? (
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className={cn(
                    heading,
                    "inline-flex flex-wrap items-baseline gap-3 text-[clamp(1.8rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-pf-text hover:text-pf-accent",
                  )}
                >
                  {portfolio.contact.email.split("@")[0]}
                  <span className="text-pf-accent">@</span>
                  {portfolio.contact.email.split("@")[1]}
                  <Mail className="h-[0.7em] w-[0.7em]" />
                </a>
              ) : null}
              <div className="grid gap-8 border-t border-pf-line pt-8 sm:grid-cols-[1fr_auto]">
                <ContactLinks portfolio={portfolio} className="text-pf-text/70 sm:flex sm:flex-wrap sm:gap-x-8 sm:space-y-0" />
                <ShareActions />
              </div>
            </div>
            <p className="mt-12 font-display text-[9px] uppercase tracking-[0.22em] text-pf-muted">
              {portfolio.name} · {portfolio.graduationYear} · Made with Archi
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
