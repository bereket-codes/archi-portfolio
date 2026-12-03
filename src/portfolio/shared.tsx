import { createContext, useContext } from "react";
import { Download, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Portfolio, Project } from "@/lib/types";
import type { PortfolioConfig } from "./config";
import { cn } from "@/lib/utils";

export interface ThemeProps {
  portfolio: Portfolio;
  config: PortfolioConfig;
  projects: Project[];
}

interface ThemeActions {
  openGallery: (project: Project, index: number) => void;
  share: () => void;
  downloadCv: () => void;
}

export const ThemeActionsContext = createContext<ThemeActions | null>(null);

export function useThemeActions() {
  const value = useContext(ThemeActionsContext);
  if (!value) throw new Error("Theme actions must be provided by PortfolioRenderer");
  return value;
}

export function projectImages(project: Project) {
  return project.images.length ? project.images : [project.cover];
}

export function EmptyWork({ message, className }: { message: string; className?: string }) {
  return (
    <div className={cn("border border-dashed border-pf-line px-8 py-16 text-center", className)}>
      <p className="font-display text-[10.5px] uppercase tracking-[0.22em] text-pf-muted">No published work yet</p>
      <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-pf-text/65">{message}</p>
    </div>
  );
}

export function ProjectMeta({
  project,
  className,
  separator = "·",
}: {
  project: Project;
  className?: string;
  separator?: string;
}) {
  const parts = [project.category, project.location, project.role].filter(Boolean) as string[];
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-pf-muted", className)}>
      {parts.map((part, index) => (
        <span key={part} className="inline-flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true" className="text-pf-muted/50">{separator}</span> : null}
          {part}
        </span>
      ))}
    </p>
  );
}

export function ContactLinks({
  portfolio,
  className,
  itemClassName,
  withIcons = false,
  includeLocation = true,
}: {
  portfolio: Portfolio;
  className?: string;
  itemClassName?: string;
  withIcons?: boolean;
  includeLocation?: boolean;
}) {
  const { email, phone, linkedin, behance, website, location } = portfolio.contact;
  const iconClass = "h-3.5 w-3.5 shrink-0 opacity-60";
  const item = cn("inline-flex items-center gap-2 transition-opacity hover:opacity-70", itemClassName);

  return (
    <ul className={cn("space-y-2.5 text-[12.5px]", className)}>
      {email ? (
        <li>
          <a href={`mailto:${email}`} className={item}>
            {withIcons ? <Mail className={iconClass} /> : null}
            {email}
          </a>
        </li>
      ) : null}
      {phone ? (
        <li>
          <a href={`tel:${phone}`} className={item}>
            {withIcons ? <Phone className={iconClass} /> : null}
            {phone}
          </a>
        </li>
      ) : null}
      {linkedin ? (
        <li>
          <a href={linkedin} target="_blank" rel="noreferrer" className={item}>
            {withIcons ? <Linkedin className={iconClass} /> : null}
            LinkedIn
          </a>
        </li>
      ) : null}
      {behance ? (
        <li>
          <a href={behance} target="_blank" rel="noreferrer" className={item}>
            {withIcons ? <Instagram className={iconClass} /> : null}
            Behance
          </a>
        </li>
      ) : null}
      {website ? (
        <li>
          <a href={website} target="_blank" rel="noreferrer" className={item}>
            {withIcons ? <Globe className={iconClass} /> : null}
            Website
          </a>
        </li>
      ) : null}
      {includeLocation && (location || portfolio.location) ? (
        <li className={cn("inline-flex items-center gap-2", itemClassName)}>
          {withIcons ? <MapPin className={iconClass} /> : null}
          {location || portfolio.location}
        </li>
      ) : null}
    </ul>
  );
}

export function ShareActions({
  className,
  buttonClassName,
  label = "Share portfolio",
}: {
  className?: string;
  buttonClassName?: string;
  label?: string;
}) {
  const { share, downloadCv } = useThemeActions();
  const base =
    "inline-flex items-center gap-2 border border-pf-line px-4 py-2.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-pf-text transition-colors hover:border-pf-accent hover:text-pf-accent";
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <button type="button" onClick={share} className={cn(base, buttonClassName)}>
        <Share2 className="h-3.5 w-3.5" />
        {label}
      </button>
      <button type="button" onClick={downloadCv} className={cn(base, buttonClassName)}>
        <Download className="h-3.5 w-3.5" />
        Download CV
      </button>
    </div>
  );
}

export function ProjectCaption({
  project,
  index,
  className,
  headingClassName,
  showDescription = false,
}: {
  project: Project;
  index: number;
  className?: string;
  headingClassName?: string;
  showDescription?: boolean;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[10.5px] tabular-nums tracking-[0.18em] text-pf-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className={cn("text-[clamp(1.15rem,2vw,1.6rem)] font-medium leading-tight", headingClassName)}>
          {project.title}
        </h3>
      </div>
      <ProjectMeta project={project} className="mt-2" />
      <p className="mt-4 text-[13px] leading-[1.75] text-pf-text/70">{project.summary}</p>
      {showDescription ? (
        <p className="mt-3 text-[13px] leading-[1.75] text-pf-text/55">{project.description}</p>
      ) : null}
    </div>
  );
}

export function ThemeImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  hover = true,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  hover?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("overflow-hidden bg-pf-surface", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "h-full w-full object-cover",
          hover && "transition-transform duration-[1400ms] ease-architectural group-hover:scale-[1.035]",
          imgClassName,
        )}
      />
    </div>
  );
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-display text-[10px] uppercase tracking-[0.26em] text-pf-muted", className)}>{children}</p>
  );
}

export function isLightPalette(hex: string) {
  const value = hex.replace("#", "");
  const number = Number.parseInt(value.length === 3 ? value.split("").map((c) => c + c).join("") : value, 16);
  const r = (number >> 16) & 255;
  const g = (number >> 8) & 255;
  const b = number & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}
