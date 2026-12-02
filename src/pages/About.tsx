import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui/primitives";

const principles = [
  {
    title: "Work before words",
    body: "The portfolio is built around images, drawings and models. Text supports the work; it never replaces it.",
  },
  {
    title: "Credibility by default",
    body: "University, level, year and role are part of every project — so a drawing can be judged in context.",
  },
  {
    title: "No gatekeeping",
    body: "Students publish without approval. Quality comes from the work, not from an editorial queue.",
  },
  {
    title: "Built for Ethiopia first",
    body: "The schools, the cities and the practices are local. The platform should feel like it belongs here.",
  },
];

export default function About() {
  return (
    <div>
      <section className="shell pt-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-clay" />
              <span className="eyebrow">About Archi</span>
            </div>
            <h1 className="text-display-lg font-medium">
              A place for the work
              <br />
              that usually <span className="font-editorial font-normal italic text-clay">stays hidden</span>.
            </h1>
            <p className="mt-7 max-w-lg text-[15px] leading-[1.75] text-ink/70">
              Architecture students in Ethiopia produce remarkable work every year — housing studies, masterplans,
              interiors, renderings, physical models. Most of it ends up in a submission folder and never leaves the
              university.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.75] text-ink/70">
              Archi is a catalogue of that work, built so students can present it properly and studios can find it
              without relying on who they happen to know.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/explore" size="lg" className="gap-2">
                Explore portfolios
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink to="/signup" size="lg" variant="outline">
                Publish your work
              </ButtonLink>
            </div>
          </div>
          <ImageReveal
            src="/images/model.jpg"
            alt="Architectural model on a studio table"
            className="aspect-[4/3] w-full"
          />
        </div>
      </section>

      <section className="shell mt-20 border-t border-stone pt-14">
        <Reveal>
          <SectionHeading
            eyebrow="Principles"
            title="Four decisions that shape everything."
            description="Archi is not a job board with a gallery attached. These principles decide what gets built and what does not."
          />
        </Reveal>
        <div className="mt-12 grid gap-px bg-stone sm:grid-cols-2">
          {principles.map((principle, index) => (
            <div key={principle.title} className="bg-paper p-8">
              <span className="font-editorial text-[13px] text-clay">0{index + 1}</span>
              <h3 className="mt-3 font-display text-[18px] font-medium">{principle.title}</h3>
              <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <div className="grid gap-10 border border-stone p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">For students</p>
            <h2 className="mt-4 text-display-md font-medium">A portfolio you can send in one line.</h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
              One URL, updated whenever you finish something new. Export it as a CV, share it over email, put it on a
              Behance profile.
            </p>
            <Link to="/signup" className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-medium">
              <span className="link-underline">Create your portfolio free</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <p className="eyebrow">For studios</p>
            <h2 className="mt-4 text-display-md font-medium">Find people whose drawings you like.</h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
              Browse by discipline, software and academic level, without an account. Contact details are published by the
              student.
            </p>
            <Link to="/for-studios" className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-medium">
              <span className="link-underline">How to hire on Archi</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
