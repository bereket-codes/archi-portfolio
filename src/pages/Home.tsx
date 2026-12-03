import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useArchi } from "@/lib/store";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/types";
import { PortfolioCard, PortfolioMonogram, TalentRow } from "@/components/PortfolioCard";
import { ButtonLink } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import { ImageReveal, Reveal } from "@/components/Reveal";

const categoryImages: Record<string, string> = {
  Residential: "/images/residence.jpg",
  Commercial: "/images/tower.jpg",
  "Interior Design": "/images/interior.jpg",
  "Urban Planning": "/images/urban.jpg",
  "Landscape Architecture": "/images/landscape.jpg",
  "3D Visualization": "/images/pavilion.jpg",
};

const steps = [
  {
    title: "Create your profile",
    body: "Add your university, academic level and the tools you actually use. It takes about four minutes.",
  },
  {
    title: "Showcase your projects",
    body: "Upload drawings, renders and models. Write what you contributed, not just what the building looks like.",
  },
  {
    title: "Get discovered",
    body: "Your portfolio appears in Explore, filtered by specialization, software and academic level.",
  },
  {
    title: "Connect with opportunities",
    body: "Studios and clients reach you directly. No application forms, no anonymous CVs.",
  },
];

export default function Home() {
  const { portfolios } = useArchi();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(PROJECT_CATEGORIES[0]);
  const reduce = useReducedMotion();

  const published = useMemo(() => portfolios.filter((portfolio) => portfolio.visibility === "public"), [portfolios]);
  const featured = published.filter((portfolio) => portfolio.featured).slice(0, 4);
  const talent = published.slice(0, 5);
  const projectCount = portfolios.reduce(
    (total, portfolio) => total + portfolio.projects.filter((project) => project.status === "published").length,
    0,
  );
  const universityCount = new Set(portfolios.map((portfolio) => portfolio.university)).size;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="shell grid items-center gap-12 pb-14 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div className="relative z-10">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-clay" />
              <span className="eyebrow">
                Architecture portfolios
                <span className="hidden sm:inline"> · Addis Ababa</span>
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-display-xl font-medium"
            >
              Your work
              <br />
              deserves to
              <br />
              be{" "}
              <span className="font-editorial font-normal italic text-clay">seen.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-md text-[15.5px] leading-[1.7] text-ink/70"
            >
              Archi is where architecture students publish the drawings, renders and models they are proud of — and where
              studios, recruiters and clients find them.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <ButtonLink to="/explore" size="lg" variant="primary" className="gap-2.5">
                Explore portfolios
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink to="/signup" size="lg" variant="outline">
                Create your portfolio
              </ButtonLink>
            </motion.div>

            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-stone pt-6">
              {[
                { value: published.length, label: "Portfolios" },
                { value: projectCount, label: "Projects" },
                { value: universityCount, label: "Universities" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-medium tabular-nums">{String(stat.value).padStart(2, "0")}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <span className="absolute -left-3 top-1/2 hidden -translate-y-1/2 -rotate-90 font-display text-[10px] uppercase tracking-wider2 text-muted lg:block">
              Student work — 2024/26
            </span>
            <div className="relative">
              <ImageReveal
                src="/images/drawings.jpg"
                alt="Hand-drawn floor plans and sections with a scale rule on a studio desk"
                className="aspect-[4/5] w-full sm:aspect-[5/6]"
              />
              <div className="absolute -bottom-9 -left-2 w-[42%] max-w-[200px] border-[6px] border-paper sm:-left-8">
                <ImageReveal
                  src="/images/model.jpg"
                  alt="Chipboard and foam study model of a courtyard house at 1:100"
                  className="aspect-square w-full"
                />
              </div>
              <div className="absolute right-3 top-3 border-l-2 border-clay bg-paper/90 px-3 py-2 backdrop-blur">
                <p className="font-display text-[10px] uppercase tracking-[0.14em] text-clay-deep">Fig. 01</p>
                <p className="mt-0.5 font-display text-[12px] font-medium">Plans &amp; 1:100 model</p>
              </div>
            </div>
            <div className="mt-14 flex items-baseline justify-between gap-4 border-t border-stone pt-3">
              <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">Housing study — drawings, sections, model</p>
              <p className="hidden text-[10.5px] uppercase tracking-[0.14em] text-muted sm:block">Student work · EiABC</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIOS */}
      <section className="shell pt-10 lg:pt-16">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Featured portfolios"
            title={
              <>
                Selected work from
                <br className="hidden sm:block" /> emerging architects.
              </>
            }
            description="Four portfolios we think you should look at this month — chosen for the clarity of the work, not the polish of the website."
            action={
              <Link to="/explore" className="group inline-flex items-center gap-2 font-display text-[13px] font-medium">
                <span className="link-underline">All portfolios</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            {featured[0] ? <PortfolioCard portfolio={featured[0]} size="wide" priority /> : null}
          </div>
          <div className="min-w-0 lg:col-span-5 lg:pt-16">
            {featured[1] ? <PortfolioCard portfolio={featured[1]} size="grid" index={1} /> : null}
          </div>
          <div className="min-w-0 lg:col-span-5">
            {featured[2] ? <PortfolioCard portfolio={featured[2]} size="grid" index={2} /> : null}
          </div>
          <div className="min-w-0 lg:col-span-7">
            {featured[3] ? <PortfolioCard portfolio={featured[3]} size="wide" index={3} /> : null}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mt-24 border-y border-stone bg-surface">
        <div className="shell py-16 lg:py-24">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Explore architectural work"
              title="Six disciplines. One place to look."
              description="Filter by the kind of work you are hiring for, from housing to landscape strategy."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
            <ul className="border-t border-ink/15">
              {PROJECT_CATEGORIES.map((category, index) => {
                const count = portfolios.filter((portfolio) => portfolio.specializations.includes(category)).length;
                return (
                  <li key={category}>
                    <Link
                      to={`/explore?category=${encodeURIComponent(category)}`}
                      onMouseEnter={() => setActiveCategory(category)}
                      onFocus={() => setActiveCategory(category)}
                      className="group flex items-center justify-between gap-4 border-b border-ink/15 py-5 transition-all duration-300 hover:pl-2"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-8">
                        <span className="font-display text-[11px] tabular-nums text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[clamp(1.25rem,2.4vw,2rem)] font-medium tracking-[-0.02em] transition-colors group-hover:text-clay">
                          {category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden text-[12px] tabular-nums text-muted sm:block">
                          {String(count).padStart(2, "0")} portfolios
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center border border-ink/15 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="relative hidden aspect-[4/5] overflow-hidden bg-stone lg:block">
              {PROJECT_CATEGORIES.map((category) => (
                <motion.img
                  key={category}
                  src={categoryImages[category]}
                  alt={category}
                  loading="lazy"
                  animate={{ opacity: category === activeCategory ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-paper/90 to-transparent p-5">
                <p className="font-display text-[10px] uppercase tracking-wider2 text-ink/60">Now viewing</p>
                <p className="mt-1 font-display text-lg text-ink">{activeCategory}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="shell py-20 lg:py-28">
        <Reveal>
          <SectionHeading index="03" eyebrow="How Archi works" title="Four steps from studio desk to opportunity." />
        </Reveal>
        <div className="mt-14 grid gap-px bg-stone sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08} className="bg-paper">
              <div className="flex h-full flex-col gap-6 p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-[38px] leading-none text-clay/80">{String(index + 1).padStart(2, "0")}</span>
                  <span className="h-px flex-1 bg-stone/90 ml-5" />
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-medium">{step.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/signup" variant="outline" size="md" className="gap-2">
            Start with your first project
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>

      {/* EMERGING TALENT */}
      <section className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Emerging talent"
            title="Students and graduates open to work."
            description="A shortlist of portfolios currently looking for internships, junior roles or freelance commissions."
            action={
              <Link to="/explore" className="group inline-flex items-center gap-2 font-display text-[13px] font-medium">
                <span className="link-underline">Browse all talent</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 border-t border-ink/15">
          {talent.map((portfolio, index) => (
            <TalentRow key={portfolio.id} portfolio={portfolio} index={index} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="shell">
          <div className="relative overflow-hidden bg-ink px-6 py-16 text-paper sm:px-12 lg:px-16 lg:py-24">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-paper/10" />
            <div className="pointer-events-none absolute -bottom-32 right-16 h-96 w-96 rounded-full border border-paper/10" />
            <div className="relative grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
              <div>
                <span className="eyebrow text-paper/50">For students &amp; graduates</span>
                <h2 className="mt-5 max-w-2xl text-display-lg font-medium">
                  Show the work.
                  <br />
                  Let the work <span className="font-editorial font-normal italic text-clay-ink">speak</span>.
                </h2>
                <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-paper/60">
                  Publish your projects in an afternoon. Get a portfolio URL you can put on a CV, in an email or on a
                  Behance profile.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink to="/signup" size="lg" variant="dark" className="gap-2">
                    Create your portfolio
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <Link
                    to="/for-studios"
                    className="inline-flex h-[52px] items-center gap-2 border border-paper/25 px-8 font-display text-[13px] font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
                  >
                    I&apos;m hiring instead
                  </Link>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 border-b border-paper/15 pb-4">
                  <PortfolioMonogram name="Free forever" className="h-11 w-11 bg-paper text-ink text-[12px]" />
                  <div>
                    <p className="font-display text-[13.5px] font-medium">Free for students</p>
                    <p className="text-[12px] text-paper/50">Unlimited projects, one public URL</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <PortfolioMonogram name="No CV" className="h-11 w-11 border border-paper/25 bg-transparent text-[12px]" />
                  <div>
                    <p className="font-display text-[13.5px] font-medium">Work first</p>
                    <p className="text-[12px] text-paper/50">Images, drawings and process</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="shell mt-14 flex flex-wrap items-center justify-between gap-4">
        <Badge tone="outline">Built for Ethiopian architecture schools</Badge>
        <p className="text-[12px] text-muted">Portfolios are public. Contact details are shared only with the owner’s consent.</p>
      </div>
    </div>
  );
}
