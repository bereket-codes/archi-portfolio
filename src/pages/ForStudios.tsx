import { ArrowRight, ArrowUpRight, Filter, Mail, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useArchi } from "@/lib/store";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, ImageReveal } from "@/components/Reveal";
import { Badge, SectionHeading } from "@/components/ui/primitives";

export default function ForStudios() {
  const { portfolios } = useArchi();
  const publicCount = portfolios.filter((portfolio) => portfolio.visibility === "public").length;

  return (
    <div>
      <section className="shell pt-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-clay" />
              <span className="eyebrow">For studios, recruiters &amp; clients</span>
            </div>
            <h1 className="text-display-lg font-medium">
              Hire on the
              <br />
              <span className="font-editorial font-normal italic text-clay">drawings</span>, not the CV.
            </h1>
            <p className="mt-7 max-w-lg text-[15px] leading-[1.75] text-ink/70">
              Every portfolio on Archi shows real architectural work with the student’s specific contribution attached.
              You can browse everything without creating an account.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/explore" size="lg" className="gap-2">
                Browse {publicCount} portfolios
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="mailto:hello@archi.et?subject=Hiring%20on%20Archi" size="lg" variant="outline">
                Talk to us
              </ButtonLink>
            </div>
          </div>
          <ImageReveal src="/images/tower.jpg" alt="Contemporary office tower facade" className="aspect-[3/4] w-full" />
        </div>
      </section>

      <section className="shell mt-20 border-t border-stone pt-14">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps, no account required."
            description="Archi is a discovery tool first. Recruitment tools and saved shortlists come later."
          />
        </Reveal>
        <div className="mt-12 grid gap-px bg-stone sm:grid-cols-3">
          {[
            {
              icon: Search,
              title: "Search the work",
              body: "Filter by discipline, software, university or academic level. Sort by newest or featured.",
            },
            {
              icon: Filter,
              title: "Read the contribution",
              body: "Each project states the student’s role, the tools used and the design objectives — so you know what they actually did.",
            },
            {
              icon: Mail,
              title: "Contact directly",
              body: "Write to the email or phone the student chose to publish. No middle layer, no application funnel.",
            },
          ].map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="bg-paper p-8">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-clay" strokeWidth={1.5} />
                  <span className="font-editorial text-[13px] text-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-medium">{step.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{step.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="shell mt-20">
        <div className="grid gap-10 border border-stone p-8 sm:p-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Badge tone="clay">Coming next</Badge>
            <h2 className="mt-4 text-display-md font-medium">Studio accounts and shortlists.</h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
              We are building a studio workspace with saved portfolios, team notes and a talent pipeline. Until then,
              everything you need is public — you can save links with your browser or copy portfolio URLs into your own
              tracker.
            </p>
            <a
              href="mailto:hello@archi.et?subject=Studio%20accounts"
              className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-medium"
            >
              <span className="link-underline">Register your interest</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="space-y-4">
            {[
              "Every project states the student’s own contribution",
              "Students control their visibility and contact details",
              "No fees for students, ever",
              "Portfolios are public and shareable",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 border-b border-stone pb-4">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-clay" />
                <p className="text-[13.5px] leading-relaxed text-ink/75">{item}</p>
              </div>
            ))}
            <Link to="/explore" className="inline-flex items-center gap-2 pt-2 font-display text-[13px] font-medium">
              <span className="link-underline">Start exploring</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
