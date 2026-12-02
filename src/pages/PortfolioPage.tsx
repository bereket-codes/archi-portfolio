import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { useArchi } from "@/lib/store";
import type { Project } from "@/lib/types";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { ImageReveal } from "@/components/Reveal";
import { useToast } from "@/components/ui/toast";
import { printPortfolioCv } from "@/lib/cv";
import { cn, formatDate } from "@/lib/utils";

export default function PortfolioPage() {
  const { slug } = useParams<{ slug: string }>();
  const { getPortfolioBySlug, portfolios } = useArchi();
  const { toast } = useToast();

  const portfolio = slug ? getPortfolioBySlug(slug) : undefined;
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number; title: string } | null>(null);

  const publishedProjects = useMemo(
    () => portfolio?.projects.filter((project) => project.status === "published") ?? [],
    [portfolio],
  );

  const related = useMemo(
    () =>
      portfolios
        .filter(
          (item) =>
            item.id !== portfolio?.id &&
            item.visibility === "public" &&
            item.specializations.some((specialization) => portfolio?.specializations.includes(specialization)),
        )
        .slice(0, 3),
    [portfolios, portfolio],
  );

  if (!portfolio || portfolio.visibility === "draft") {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-display-md font-medium">This portfolio isn&apos;t available.</h1>
        <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
          The portfolio may still be a draft, or the link may be out of date. You can browse published work instead.
        </p>
        <div className="mt-8 flex gap-3">
          <ButtonLink to="/explore">Explore portfolios</ButtonLink>
          <ButtonLink to="/" variant="outline">
            Back home
          </ButtonLink>
        </div>
      </div>
    );
  }

  const profile = portfolio;

  async function share() {
    const url = `${window.location.origin}/portfolio/${profile.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${profile.name} — Archi portfolio`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("Portfolio link copied to clipboard");
    } catch {
      toast("Could not share — copy the URL from your address bar");
    }
  }

  function downloadCv() {
    const opened = printPortfolioCv(profile);
    if (!opened) toast("Allow pop-ups to export the CV as a PDF");
  }

  function openLightbox(project: Project, index: number) {
    const images = (project.images.length ? project.images : [project.cover]).map((src, imageIndex) => ({
      src,
      caption: `${project.title} — ${imageIndex + 1} of ${project.images.length || 1}`,
    }));
    setLightbox({ images, index, title: project.title });
  }

  return (
    <div data-portfolio-theme={portfolio.theme ?? "studio"} className="min-h-screen">
      {/* HEADER */}
      <section className="shell pt-10 lg:pt-14">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 font-display text-[12px] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All portfolios
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {portfolio.specializations.map((specialization) => (
                <Badge key={specialization} tone="outline">
                  {specialization}
                </Badge>
              ))}
              {portfolio.featured ? <Badge tone="clay">Featured portfolio</Badge> : null}
            </div>
            <h1 className="text-display-xl font-medium leading-[0.92]">{portfolio.name}</h1>
            <p className="mt-5 font-editorial text-[19px] italic text-ink/70">{portfolio.title}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-muted">
              <span>{portfolio.university}</span>
              <span className="hidden h-1 w-1 bg-muted sm:block" />
              <span>
                {portfolio.level} · Class of {portfolio.graduationYear}
              </span>
              <span className="hidden h-1 w-1 bg-muted sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {portfolio.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button onClick={downloadCv} variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Download CV
            </Button>
            <Button onClick={share} variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <ButtonLink href={`mailto:${portfolio.contact.email}`} variant="primary" className="gap-2">
              <Mail className="h-4 w-4" />
              Contact
            </ButtonLink>
          </div>
        </div>

        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-stone sm:aspect-[21/9]">
          <ImageReveal src={portfolio.cover} alt={`${portfolio.name} — portfolio cover`} className="h-full w-full" />
          <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
            <span className="bg-paper/95 px-3 py-1.5 font-display text-[10.5px] uppercase tracking-[0.14em] text-ink">
              Portfolio · updated {formatDate(portfolio.updatedAt)}
            </span>
            <span className="bg-ink/80 px-3 py-1.5 font-display text-[10.5px] uppercase tracking-[0.14em] text-paper backdrop-blur">
              {publishedProjects.length} {publishedProjects.length === 1 ? "project" : "projects"}
            </span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="shell mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <div>
          <section>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-clay" />
              <span className="eyebrow">Profile</span>
            </div>
            <p className="max-w-2xl text-[16px] leading-[1.75] text-ink/80">{portfolio.about}</p>
          </section>

          <section className="mt-16">
            <SectionHeading
              eyebrow={`Selected work — ${String(publishedProjects.length).padStart(2, "0")}`}
              title="Projects"
              className="mb-10"
            />

            {publishedProjects.length === 0 ? (
              <p className="border border-dashed border-stone p-10 text-[14px] text-muted">
                This portfolio has no published projects yet.
              </p>
            ) : (
              <div className="space-y-20">
                {publishedProjects.map((project, index) => (
                  <ProjectEntry key={project.id} project={project} index={index} onOpen={openLightbox} />
                ))}
              </div>
            )}
          </section>

          {/* Education & experience */}
          <section className="mt-24 grid gap-12 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-[11px] font-medium uppercase tracking-wider2 text-muted">Education</h2>
              <div className="mt-5 space-y-6 border-t border-stone pt-6">
                {portfolio.education.length === 0 ? <p className="text-[13px] text-muted">—</p> : null}
                {portfolio.education.map((entry) => (
                  <div key={entry.id} className="print-block">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-display text-[14.5px] font-medium leading-snug">{entry.program}</p>
                      <span className="shrink-0 font-display text-[11.5px] tabular-nums text-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted">{entry.institution}</p>
                    {entry.detail ? <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">{entry.detail}</p> : null}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-[11px] font-medium uppercase tracking-wider2 text-muted">Experience</h2>
              <div className="mt-5 space-y-6 border-t border-stone pt-6">
                {portfolio.experience.length === 0 ? <p className="text-[13px] text-muted">—</p> : null}
                {portfolio.experience.map((entry) => (
                  <div key={entry.id} className="print-block">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-display text-[14.5px] font-medium leading-snug">{entry.role}</p>
                      <span className="shrink-0 font-display text-[11.5px] tabular-nums text-muted">
                        {entry.startYear}–{entry.endYear ?? "present"}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted">{entry.organization}</p>
                    {entry.detail ? <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60">{entry.detail}</p> : null}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* SIDEBAR */}
        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="border-t border-ink/15 pt-6">
              <p className="eyebrow mb-4">Software</p>
              <ul className="space-y-2">
                {portfolio.software.map((tool) => (
                  <li key={tool} className="flex items-center justify-between text-[13px]">
                    <span className="text-ink/80">{tool}</span>
                    <span className="h-px flex-1 bg-stone mx-3" />
                    <span className="h-1.5 w-1.5 bg-clay/70" />
                  </li>
                ))}
                {portfolio.software.length === 0 ? <li className="text-[13px] text-muted">—</li> : null}
              </ul>
            </div>

            <div className="border-t border-ink/15 pt-6">
              <p className="eyebrow mb-4">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {portfolio.skills.map((skill) => (
                  <Badge key={skill} tone="stone">
                    {skill}
                  </Badge>
                ))}
                {portfolio.skills.length === 0 ? <p className="text-[13px] text-muted">—</p> : null}
              </div>
            </div>

            <div className="border-t border-ink/15 pt-6">
              <p className="eyebrow mb-4">Contact</p>
              <ul className="space-y-3 text-[13px]">
                <li>
                  <a href={`mailto:${portfolio.contact.email}`} className="link-underline inline-flex items-center gap-2 text-ink/80 hover:text-ink">
                    <Mail className="h-3.5 w-3.5 text-muted" />
                    {portfolio.contact.email}
                  </a>
                </li>
                {portfolio.contact.phone ? (
                  <li>
                    <a href={`tel:${portfolio.contact.phone}`} className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
                      <Phone className="h-3.5 w-3.5 text-muted" />
                      {portfolio.contact.phone}
                    </a>
                  </li>
                ) : null}
                {portfolio.contact.linkedin ? (
                  <li>
                    <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
                      <Linkedin className="h-3.5 w-3.5 text-muted" />
                      LinkedIn
                    </a>
                  </li>
                ) : null}
                {portfolio.contact.behance ? (
                  <li>
                    <a href={portfolio.contact.behance} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
                      <Instagram className="h-3.5 w-3.5 text-muted" />
                      Behance
                    </a>
                  </li>
                ) : null}
                {portfolio.contact.website ? (
                  <li>
                    <a href={portfolio.contact.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink/80 hover:text-ink">
                      <Globe className="h-3.5 w-3.5 text-muted" />
                      Website
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="bg-[#F1EFE9] p-5">
              <p className="font-display text-[13px] font-medium">Interested in this profile?</p>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                Send a message with the role, project or commission in mind. Contact details are published by the student.
              </p>
              <Button
                variant="primary"
                size="sm"
                className="mt-4 w-full gap-2"
                onClick={() => {
                  window.location.href = `mailto:${portfolio.contact.email}?subject=Opportunity via Archi — ${portfolio.name}`;
                }}
              >
                <Mail className="h-3.5 w-3.5" />
                Email {portfolio.name.split(" ")[0]}
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* RELATED */}
      {related.length > 0 ? (
        <section className="shell mt-24 border-t border-stone pt-14">
          <SectionHeading eyebrow="More like this" title="Other portfolios in these disciplines" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} to={`/portfolio/${item.slug}`} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-stone">
                  <img
                    src={item.cover}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-architectural group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-[14px] font-medium">{item.name}</p>
                    <p className="text-[12px] text-muted">{item.specializations[0]}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <AnimatePresence>
        {lightbox ? (
          <Lightbox
            images={lightbox.images}
            index={lightbox.index}
            title={lightbox.title}
            onClose={() => setLightbox(null)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ProjectEntry({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project, index: number) => void;
}) {
  const gallery = project.images.length ? project.images : [project.cover];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="print-block"
    >
      <div className="flex items-center justify-between gap-4 border-b border-stone pb-4">
        <div className="flex items-baseline gap-4">
          <span className="font-editorial text-[15px] text-clay">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium tracking-[-0.02em]">{project.title}</h3>
        </div>
        <span className="shrink-0 text-[12px] tabular-nums text-muted">{project.year}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5" />
          {project.category}
        </span>
        {project.location ? (
          <>
            <span className="h-1 w-1 bg-muted" />
            <span>{project.location}</span>
          </>
        ) : null}
        <span className="h-1 w-1 bg-muted" />
        <span>{project.role}</span>
      </div>

      <button
        type="button"
        onClick={() => onOpen(project, 0)}
        className="group relative mt-6 block w-full overflow-hidden bg-stone text-left"
        aria-label={`Open ${project.title} images full screen`}
      >
        <div className={cn("aspect-[16/10] w-full", index % 2 === 0 ? "sm:aspect-[16/9]" : "sm:aspect-[3/2]")}>
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-architectural group-hover:scale-[1.03]"
          />
        </div>
        <span className="absolute bottom-3 right-3 bg-paper/95 px-3 py-1.5 font-display text-[10.5px] uppercase tracking-[0.14em] text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View gallery · {gallery.length} images
        </span>
      </button>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="font-editorial text-[16.5px] italic leading-relaxed text-ink/80">{project.summary}</p>
          <p className="mt-4 text-[14px] leading-[1.75] text-ink/70">{project.description}</p>

          {project.concept ? (
            <blockquote className="mt-6 border-l-2 border-clay pl-4">
              <p className="font-display text-[10.5px] uppercase tracking-wider2 text-muted">Concept</p>
              <p className="mt-1.5 font-editorial text-[15px] italic leading-relaxed text-ink/80">{project.concept}</p>
            </blockquote>
          ) : null}
        </div>

        <div className="space-y-6">
          {project.objectives && project.objectives.length > 0 ? (
            <div>
              <p className="font-display text-[10.5px] uppercase tracking-wider2 text-muted">Design objectives</p>
              <ul className="mt-3 space-y-2">
                {project.objectives.map((objective) => (
                  <li key={objective} className="flex gap-2.5 text-[13px] leading-relaxed text-ink/70">
                    <span className="mt-[7px] h-1 w-1 shrink-0 bg-clay" />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="font-display text-[10.5px] uppercase tracking-wider2 text-muted">Tools</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <Badge key={tool} tone="outline">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {gallery.length > 1 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {gallery.slice(1).map((src, imageIndex) => (
            <button
              key={`${src}-${imageIndex}`}
              type="button"
              onClick={() => onOpen(project, imageIndex + 1)}
              className="group aspect-[4/3] overflow-hidden bg-stone"
              aria-label={`Open image ${imageIndex + 2} of ${project.title}`}
            >
              <img
                src={src}
                alt={`${project.title} — view ${imageIndex + 2}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-architectural group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      ) : null}
    </motion.article>
  );
}
