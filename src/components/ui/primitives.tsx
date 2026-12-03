import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "stone",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "stone" | "ink" | "clay" | "outline";
}) {
  const tones = {
    stone: "bg-stone/60 text-ink/80",
    ink: "bg-ink text-paper",
    clay: "bg-clay/15 text-clay-deep",
    outline: "border border-ink/15 text-ink/70",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 font-display text-[10.5px] font-medium uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton bg-stone/60", className)} />;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <div className="mb-4 flex items-center gap-3">
            {index ? <span className="font-display text-[11px] tabular-nums tracking-[0.08em] text-clay">{index}</span> : null}
            <span className="h-px w-8 bg-clay/70" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        ) : null}
        <h2 className="text-display-md font-medium">{title}</h2>
        {description ? <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-stone px-6 py-20 text-center">
      {icon ? <div className="mb-5 text-muted/70">{icon}</div> : null}
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">{description}</p>
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  );
}
