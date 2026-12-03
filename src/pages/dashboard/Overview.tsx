import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Copy, Eye, Layers, Plus } from "lucide-react";
import { useArchi } from "@/lib/store";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { cn, formatDate } from "@/lib/utils";

export default function Overview() {
  const { portfolio } = useArchi();
  const { toast } = useToast();

  if (!portfolio) return null;

  const published = portfolio.projects.filter((project) => project.status === "published");
  const drafts = portfolio.projects.filter((project) => project.status === "draft");

  const checks = [
    { label: "Add your professional title", done: portfolio.title !== "" && portfolio.title !== "Architecture Student" },
    { label: "Add your university and location", done: Boolean(portfolio.university) && Boolean(portfolio.location) },
    { label: "Write an about section (40+ words)", done: portfolio.about.split(/\s+/).filter(Boolean).length >= 40 },
    { label: "Choose your specializations", done: portfolio.specializations.length > 0 },
    { label: "Select the software you use", done: portfolio.software.length > 0 },
    { label: "Add at least one project", done: portfolio.projects.length > 0 },
    { label: "Add education history", done: portfolio.education.length > 0 },
    { label: "Add contact details", done: Boolean(portfolio.contact.email) },
  ];

  const completed = checks.filter((check) => check.done).length;
  const percent = Math.round((completed / checks.length) * 100);
  const firstMissing = checks.findIndex((check) => !check.done);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/portfolio/${portfolio!.slug}`);
      toast("Portfolio URL copied");
    } catch {
      toast("Copy failed — select the URL manually");
    }
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="font-display text-[11px] uppercase tracking-wider2 text-muted">
          {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <h1 className="mt-2 text-display-md font-medium">
          Hello, {portfolio.name.split(" ")[0]}.
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
          {percent === 100
            ? "Your portfolio is complete and published. Keep adding work as it develops."
            : "A few small additions will make your portfolio easier to find and easier to trust."}
        </p>
      </div>

      {/* Completion */}
      <section className="grid gap-8 border border-stone bg-surface p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-12">
        <div className="flex items-center gap-5">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(var(--stone-rgb))" strokeWidth="4" />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="rgb(var(--clay-rgb))"
                strokeWidth="4"
                strokeDasharray={`${(percent / 100) * 276.5} 276.5`}
                strokeLinecap="butt"
                className="transition-all duration-700 ease-architectural"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-[24px] font-medium tabular-nums leading-none">{percent}%</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.14em] text-muted">complete</span>
            </div>
          </div>
          <div>
            <p className="font-display text-[14px] font-medium">Portfolio completion</p>
            <p className="mt-1 text-[12.5px] text-muted">
              {completed} of {checks.length} steps done
            </p>
            {firstMissing >= 0 ? (
              <Link
                to="/dashboard/profile"
                className="mt-3 inline-flex items-center gap-1.5 font-display text-[12px] font-medium underline underline-offset-4"
              >
                Next: {checks[firstMissing].label}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ) : (
              <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-clay-deep">
                <Check className="h-3.5 w-3.5" /> Everything is in place
              </p>
            )}
          </div>
        </div>

        <ul className="grid gap-2 border-t border-stone/80 pt-5 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {checks.map((check) => (
            <li key={check.label} className="flex items-start gap-2.5 text-[12.5px]">
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border",
                  check.done ? "border-clay bg-clay text-paper" : "border-ink/20",
                )}
              >
                {check.done ? <Check className="h-2.5 w-2.5" /> : null}
              </span>
              <span className={check.done ? "text-muted line-through decoration-stone" : "text-ink/80"}>{check.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Public link */}
      <section className="border border-stone p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted" />
            <p className="font-display text-[13px] font-medium">Public portfolio URL</p>
            <Badge tone={portfolio.visibility === "public" ? "clay" : "stone"}>
              {portfolio.visibility === "public" ? "Live" : portfolio.visibility === "unlisted" ? "Unlisted" : "Draft"}
            </Badge>
          </div>
          <Link to="/dashboard/account" className="text-[12px] text-muted underline underline-offset-4 hover:text-ink">
            Change visibility
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 truncate border border-stone bg-paper px-3 py-2.5 font-mono text-[12px] text-ink/80">
            {window.location.host}/portfolio/{portfolio.slug}
          </code>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={copy} className="gap-1.5">
              <Copy className="h-3.5 w-3.5" />
              Copy
            </Button>
            <ButtonLink to={`/portfolio/${portfolio.slug}`} size="sm" className="gap-1.5">
              Open
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-px bg-stone sm:grid-cols-3">
        {[
          { label: "Published projects", value: published.length, note: "visible on your portfolio" },
          { label: "Drafts", value: drafts.length, note: "only visible to you" },
          { label: "Software listed", value: portfolio.software.length, note: "used for discovery filters" },
        ].map((stat) => (
          <div key={stat.label} className="bg-paper p-6">
            <p className="font-display text-[34px] font-medium leading-none tabular-nums">{String(stat.value).padStart(2, "0")}</p>
            <p className="mt-3 font-display text-[12.5px] font-medium">{stat.label}</p>
            <p className="mt-1 text-[11.5px] text-muted">{stat.note}</p>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your work</p>
            <h2 className="mt-2 font-display text-[22px] font-medium">Recent projects</h2>
          </div>
          <div className="flex gap-2">
            <ButtonLink to="/dashboard/projects/new" size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              New project
            </ButtonLink>
            {portfolio.projects.length > 0 ? (
              <Link to="/dashboard/projects" className="hidden items-center gap-1 px-2 text-[12px] text-muted hover:text-ink sm:inline-flex">
                All projects
                <ArrowRight className="h-3 w-3" />
              </Link>
            ) : null}
          </div>
        </div>

        {portfolio.projects.length === 0 ? (
          <EmptyState
            title="Nothing published yet"
            description="Start with the project you are proudest of. One strong project is better than six average ones."
            icon={<Layers className="h-7 w-7" />}
            action={
              <ButtonLink to="/dashboard/projects/new" className="gap-2">
                <Plus className="h-4 w-4" />
                Add your first project
              </ButtonLink>
            }
          />
        ) : (
          <ul className="border-t border-ink/15">
            {portfolio.projects.slice(0, 4).map((project) => (
              <li key={project.id} className="flex items-center gap-4 border-b border-stone py-4">
                <div className="h-14 w-20 shrink-0 overflow-hidden bg-stone">
                  <img src={project.cover} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[13.5px] font-medium">{project.title}</p>
                  <p className="mt-0.5 truncate text-[11.5px] text-muted">
                    {project.category} · {project.year} · updated {formatDate(project.year ? `${project.year}-01-01T00:00:00.000Z` : portfolio.updatedAt)}
                  </p>
                </div>
                <Badge tone={project.status === "published" ? "outline" : "stone"}>
                  {project.status === "published" ? "Published" : "Draft"}
                </Badge>
                <Link
                  to={`/dashboard/projects/${project.id}/edit`}
                  className="shrink-0 font-display text-[12px] text-ink/70 underline underline-offset-4 hover:text-ink"
                >
                  Edit
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col items-start justify-between gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center">
        <p className="text-[12.5px] text-muted">
          Portfolio last updated {formatDate(portfolio.updatedAt)}.
        </p>
        <Link to="/explore" className="inline-flex items-center gap-1.5 font-display text-[12.5px] font-medium">
          See how others present their work
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
