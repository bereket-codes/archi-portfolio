import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Portfolio, Project } from "@/lib/types";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { useToast } from "@/components/ui/toast";
import { printPortfolioCv } from "@/lib/cv";
import { cn } from "@/lib/utils";
import {
  fontClass,
  normalizeConfig,
  orderProjects,
  paletteStyle,
  type PortfolioConfig,
} from "./config";
import { ThemeActionsContext } from "./shared";
import { ObsidianTheme } from "./themes/Obsidian";
import { AtelierTheme } from "./themes/Atelier";
import { MonolithTheme } from "./themes/Monolith";
import { CanvasTheme } from "./themes/Canvas";
import { NocturneTheme } from "./themes/Nocturne";

const LAYOUTS = {
  obsidian: ObsidianTheme,
  atelier: AtelierTheme,
  monolith: MonolithTheme,
  canvas: CanvasTheme,
  nocturne: NocturneTheme,
};

/**
 * One renderer, five layouts. The published configuration picks the component;
 * colours, fonts and heading scale are applied here so a layout never contains
 * a hard-coded palette.
 */
export function PortfolioRenderer({
  portfolio,
  config: rawConfig,
  preview = false,
  className,
}: {
  portfolio: Portfolio;
  config: PortfolioConfig;
  preview?: boolean;
  className?: string;
}) {
  const config = useMemo(() => normalizeConfig(rawConfig), [rawConfig]);
  const rootRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number; title: string } | null>(null);

  // Heading sizes are relative to the layout's own width, so the studio's
  // 390px / 834px previews get true mobile and tablet proportions.
  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const apply = () => element.style.setProperty("--pf-unit", `${element.clientWidth}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const projects = useMemo(() => {
    const published = portfolio.projects.filter((project) => project.status === "published");
    const ordered = orderProjects(published, config.featuredProjectIds);
    return preview ? ordered.slice(0, 2) : ordered;
  }, [portfolio.projects, config.featuredProjectIds, preview]);

  function openGallery(project: Project, index: number) {
    const images = (project.images.length ? project.images : [project.cover]).map((src, imageIndex, all) => ({
      src,
      caption: `${project.title} — ${imageIndex + 1} of ${all.length}`,
    }));
    setLightbox({ images, index, title: project.title });
  }

  async function share() {
    const url = `${window.location.origin}/portfolio/${portfolio.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${portfolio.name} — Archi portfolio`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("Portfolio link copied to clipboard");
    } catch {
      toast("Could not share — copy the URL from your address bar");
    }
  }

  function downloadCv() {
    const opened = printPortfolioCv(portfolio);
    if (!opened) toast("Allow pop-ups to export the CV as a PDF");
  }

  const Layout = LAYOUTS[config.theme] ?? ObsidianTheme;
  const actions = { openGallery, share, downloadCv };

  return (
    <ThemeActionsContext.Provider value={actions}>
      <div
        ref={rootRef}
        data-portfolio-theme={config.theme}
        data-pf-scale={config.headingScale}
        className={cn("relative min-h-screen bg-pf-bg text-pf-text", fontClass(config.bodyFont), className)}
        style={paletteStyle(config)}
      >
        <Layout portfolio={portfolio} config={config} projects={projects} />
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
    </ThemeActionsContext.Provider>
  );
}
