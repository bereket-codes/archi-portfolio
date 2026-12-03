import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Portfolio } from "@/lib/types";
import { cn, initials } from "@/lib/utils";
import { Badge } from "./ui/primitives";

export function PortfolioCard({
  portfolio,
  size = "grid",
  index = 0,
  priority = false,
}: {
  portfolio: Portfolio;
  size?: "grid" | "wide" | "compact";
  index?: number;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  const aspect = size === "wide" ? "aspect-[16/10]" : size === "compact" ? "aspect-[4/3]" : "aspect-[4/5]";
  const publishedProjects = portfolio.projects.filter((project) => project.status === "published");

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/portfolio/${portfolio.slug}`} className="block">
        <div className={cn("relative overflow-hidden bg-stone/50", aspect)}>
          <img
            src={portfolio.cover}
            alt={`${portfolio.name} — ${portfolio.title}`}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-[1100ms] ease-architectural group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/85 via-paper/0 to-paper/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 ease-architectural group-hover:opacity-100">
            <span className="font-display text-[12px] font-medium uppercase tracking-[0.16em] text-ink">View portfolio</span>
            <span className="flex h-9 w-9 items-center justify-center bg-paper text-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
            {portfolio.featured ? <Badge tone="ink" className="bg-paper/95 text-ink">Featured</Badge> : null}
            <Badge className="bg-paper/90 text-ink/80">{portfolio.level}</Badge>
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 pt-4">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[17px] font-medium tracking-[-0.01em]">{portfolio.name}</h3>
            <p className="mt-0.5 truncate text-[12.5px] text-muted">{portfolio.title}</p>
            <p className="mt-1.5 truncate text-[12px] text-muted/85">
              {portfolio.university.split(",")[0]} · {portfolio.location.split(",")[0]}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <span className="font-editorial text-[13px] text-ink/60">{publishedProjects.length}</span>
            <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
              {publishedProjects.length === 1 ? "project" : "projects"}
            </p>
          </div>
        </div>

        {size !== "compact" ? (
          <p className="mt-3 line-clamp-2 max-w-[46ch] text-[13px] leading-relaxed text-muted">{portfolio.about}</p>
        ) : null}
      </Link>
    </motion.article>
  );
}

export function TalentRow({ portfolio, index }: { portfolio: Portfolio; index: number }) {
  return (
    <Link
      to={`/portfolio/${portfolio.slug}`}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-stone/80 py-5 transition-colors hover:bg-stone/20 sm:gap-6"
    >
      <span className="font-display text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
      <div className="flex min-w-0 items-center gap-4">
        <div className="h-12 w-12 shrink-0 overflow-hidden bg-stone/60">
          <img src={portfolio.cover} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-medium">{portfolio.name}</p>
          <p className="truncate text-[12px] text-muted">{portfolio.title}</p>
        </div>
      </div>
      <div className="hidden items-center gap-6 sm:flex">
        <span className="max-w-[180px] truncate text-[12px] text-muted">{portfolio.university.split(",")[0]}</span>
        <span className="flex h-9 w-9 items-center justify-center border border-ink/15 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function PortfolioMonogram({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-ink font-display text-[15px] font-medium tracking-[0.08em] text-paper",
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
}
