import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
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
 * THEME 05 — NOCTURNE
 * A cinematic screening: a full-bleed opening frame, slow parallax on the
 * renders and project plates that behave like scenes rather than cards.
 */
export function NocturneTheme({ portfolio, config, projects }: ThemeProps) {
  const { openGallery } = useThemeActions();
  const heading = fontClass(config.headingFont);
  const hero = projects[0];

  return (
    <div className="min-h-screen">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-4 px-6 py-6 sm:px-10 lg:px-14">
          <a href="#top" className={cn(heading, "text-[15px] tracking-[0.02em] text-pf-text")}>
            {portfolio.name}
          </a>
          {config.navigation === "overlay" ? (
            <nav aria-label="Portfolio" className="flex items-center gap-5 font-display text-[9px] uppercase tracking-[0.22em] text-pf-text/70">
              <a href="#scenes" className="hover:text-pf-accent">Scenes</a>
              <a href="#statement" className="hover:text-pf-accent">Statement</a>
              <a href="#contact" className="hover:text-pf-accent">Contact</a>
            </nav>
          ) : (
            <nav aria-label="Portfolio" className="flex items-center gap-5 font-display text-[9px] uppercase tracking-[0.22em] text-pf-muted">
              <a href="#scenes" className="hover:text-pf-accent">Scenes</a>
              <a href="#contact" className="hover:text-pf-accent">Contact</a>
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        <section className="relative flex min-h-[560px] items-end overflow-hidden sm:min-h-[680px] lg:min-h-[760px]">
          {portfolio.cover ? (
            <motion.img
              src={portfolio.cover}
              alt={`${portfolio.name} — portfolio cover`}
              initial={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-pf-surface" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-pf-bg via-pf-bg/35 to-pf-bg/70" />
          <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-14 pt-28 sm:px-10 sm:pb-20 lg:px-14">
            <SectionLabel className="text-pf-text/70">
              {[portfolio.title, String(portfolio.graduationYear)].filter(Boolean).join(" · ")}
            </SectionLabel>
            <h1
              className={cn(
                heading,
                "mt-5 max-w-4xl text-[length:var(--pf-display)] font-normal leading-[0.9] tracking-[-0.03em] text-pf-text",
              )}
            >
              {portfolio.name}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {hero ? (
                <button
                  type="button"
                  onClick={() => openGallery(hero, 0)}
                  className="inline-flex items-center gap-2 border-b border-pf-accent pb-1 font-display text-[10px] uppercase tracking-[0.22em] text-pf-accent transition-opacity hover:opacity-70"
                >
                  Enter the work
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : null}
              <a
                href="#scenes"
                className="inline-flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.22em] text-pf-text/60 hover:text-pf-text"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                {String(projects.length).padStart(2, "0")} scenes
              </a>
            </div>
          </div>
        </section>

        <section id="scenes" className="scroll-mt-12">
          <div className="mx-auto w-full max-w-[1500px] px-6 pt-16 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-pf-line pb-5">
              <div>
                <SectionLabel>Projection</SectionLabel>
                <h2 className={cn(heading, "mt-2 text-[length:var(--pf-h2)] font-normal leading-none")}>
                  Selected scenes
                </h2>
              </div>
              <p className="max-w-xs text-[11.5px] leading-relaxed text-pf-muted">
                Each scene opens the full plate set. Best viewed slowly.
              </p>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="mx-auto w-full max-w-[1500px] px-6 py-14 sm:px-10 lg:px-14">
              <EmptyWork message="The screening has not started. Published projects will appear here." />
            </div>
          ) : config.gallery === "reel" ? (
            <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-8 sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className="group w-[82%] shrink-0 snap-start sm:w-[56%] lg:w-[42%]"
                >
                  <button
                    type="button"
                    onClick={() => openGallery(project, 0)}
                    className="block w-full text-left"
                    aria-label={`Open ${project.title} images`}
                  >
                    <ThemeImage
                      src={project.cover}
                      alt={project.title}
                      className="aspect-[3/4] w-full"
                      priority={index === 0}
                    />
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-accent">
                          Scene {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className={cn(heading, "mt-1.5 text-[clamp(1.3rem,2.2vw,1.9rem)] leading-tight")}>
                          {project.title}
                        </h3>
                        <ProjectMeta project={project} className="mt-2" />
                      </div>
                      <span className="shrink-0 font-display text-[10px] tabular-nums text-pf-muted">{project.year}</span>
                    </div>
                    <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-pf-text/60">{project.summary}</p>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div>
              {projects.map((project, index) => (
                <CinemaScene
                  key={project.id}
                  project={project}
                  index={index}
                  headingClass={heading}
                  onOpen={() => openGallery(project, 0)}
                />
              ))}
            </div>
          )}
        </section>

        <section id="statement" className="scroll-mt-16 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
            {portfolio.about ? (
              <div className="mx-auto max-w-3xl text-center">
                <SectionLabel className="justify-center">Statement</SectionLabel>
                <p className={cn(heading, "mt-6 text-[clamp(1.4rem,3vw,2.4rem)] font-normal leading-[1.35] text-pf-text/85")}>
                  “{portfolio.about.split(". ")[0]}.”
                </p>
                <p className="mx-auto mt-6 max-w-xl text-[13px] leading-[1.9] text-pf-text/55">{portfolio.about}</p>
              </div>
            ) : null}

            <div className="mx-auto mt-16 grid max-w-4xl gap-10 border-t border-pf-line pt-10 sm:grid-cols-3">
              <div>
                <p className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-accent">Education</p>
                <ul className="mt-4 space-y-3">
                  {portfolio.education.map((entry) => (
                    <li key={entry.id} className="text-[11.5px] leading-relaxed text-pf-text/60">
                      <span className="block text-pf-text/80">{entry.program}</span>
                      {entry.institution} · {entry.startYear}–{entry.endYear ?? "now"}
                    </li>
                  ))}
                  {portfolio.education.length === 0 ? <li className="text-[11.5px] text-pf-muted">—</li> : null}
                </ul>
              </div>
              <div>
                <p className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-accent">Experience</p>
                <ul className="mt-4 space-y-3">
                  {portfolio.experience.map((entry) => (
                    <li key={entry.id} className="text-[11.5px] leading-relaxed text-pf-text/60">
                      <span className="block text-pf-text/80">{entry.role}</span>
                      {entry.organization} · {entry.startYear}–{entry.endYear ?? "now"}
                    </li>
                  ))}
                  {portfolio.experience.length === 0 ? <li className="text-[11.5px] text-pf-muted">—</li> : null}
                </ul>
              </div>
              <div>
                <p className="font-display text-[9px] uppercase tracking-[0.24em] text-pf-accent">Craft</p>
                <p className="mt-4 text-[11.5px] leading-[2] text-pf-text/60">
                  {portfolio.software.join(", ") || "—"}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                  {portfolio.skills.slice(0, 6).map((skill) => (
                    <span key={skill} className="text-[10.5px] uppercase tracking-[0.1em] text-pf-muted">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-16 border-t border-pf-line">
          <div className="mx-auto w-full max-w-[1500px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2 className={cn(heading, "mt-4 text-[length:var(--pf-h2)] font-normal leading-[1.02]")}>
                  The next scene
                  <br />
                  starts with a message.
                </h2>
                {portfolio.contact.email ? (
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="mt-7 inline-flex items-center gap-3 border-b border-pf-accent pb-1 font-display text-[12px] tracking-[0.08em] text-pf-accent hover:opacity-70"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {portfolio.contact.email}
                  </a>
                ) : null}
              </div>
              <div className="lg:text-right">
                <ContactLinks portfolio={portfolio} className="text-pf-text/65 lg:inline-block lg:text-left" />
                <ShareActions className="mt-6 lg:justify-end" />
              </div>
            </div>
            <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-pf-line pt-5 font-display text-[9px] uppercase tracking-[0.24em] text-pf-muted">
              <span>
                {portfolio.name} — {portfolio.graduationYear}
              </span>
              <span>Archi · {portfolio.location.split(",")[0]}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function CinemaScene({
  project,
  index,
  headingClass,
  onOpen,
}: {
  project: ThemeProps["projects"][number];
  index: number;
  headingClass: string;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={ref} className="relative border-t border-pf-line">
      <button
        type="button"
        onClick={onOpen}
        className="group relative block h-[62vh] min-h-[420px] w-full overflow-hidden text-left sm:h-[74vh]"
        aria-label={`Open ${project.title} images`}
      >
        <motion.div style={reduce ? undefined : { y }} className="absolute inset-[-8%]">
          <img
            src={project.cover}
            alt={project.title}
            loading={index === 0 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-architectural group-hover:scale-[1.03]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-pf-bg via-pf-bg/25 to-pf-bg/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1500px] px-6 pb-8 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-[9px] uppercase tracking-[0.26em] text-pf-accent">
                Scene {String(index + 1).padStart(2, "0")} · {project.year}
              </p>
              <h3 className={cn(headingClass, "mt-2 text-[clamp(1.8rem,4vw,3.4rem)] leading-[0.98] text-pf-text")}>
                {project.title}
              </h3>
              <p className="mt-3 max-w-xl text-[13px] leading-[1.75] text-pf-text/70">{project.summary}</p>
              <ProjectMeta project={project} className="mt-3 text-pf-text/60" />
            </div>
            <span className="inline-flex items-center gap-2 border border-pf-text/25 px-4 py-2.5 font-display text-[9px] uppercase tracking-[0.2em] text-pf-text backdrop-blur-sm transition-colors group-hover:border-pf-accent group-hover:text-pf-accent">
              {projectImages(project).length} plates
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
