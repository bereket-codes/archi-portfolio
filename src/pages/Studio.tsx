import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  Loader2,
  Monitor,
  RotateCcw,
  Save,
  Smartphone,
  Tablet,
  Undo2,
  X,
} from "lucide-react";
import { useArchi } from "@/lib/store";
import type { Portfolio } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { PortfolioRenderer } from "@/portfolio/PortfolioRenderer";
import {
  FONTS,
  HEADING_SCALES,
  PORTFOLIO_THEME_LIST,
  THEME_MAP,
  configForTheme,
  normalizeConfig,
  paletteOf,
  type FontKey,
  type HeadingScale,
  type PortfolioConfig,
  type PortfolioTheme,
} from "@/portfolio/config";
import { cn } from "@/lib/utils";

const coverOptions = [
  "/images/hero-villa.jpg",
  "/images/residence.jpg",
  "/images/tower.jpg",
  "/images/interior.jpg",
  "/images/urban.jpg",
  "/images/landscape.jpg",
  "/images/pavilion.jpg",
  "/images/model.jpg",
  "/images/drawings.jpg",
  "/images/library.jpg",
];

const devices = {
  desktop: { label: "Desktop", width: 1280, height: 820, icon: Monitor },
  tablet: { label: "Tablet", width: 834, height: 900, icon: Tablet },
  mobile: { label: "Mobile", width: 390, height: 780, icon: Smartphone },
} as const;

type Device = keyof typeof devices;
type Tab = "theme" | "design" | "work";

const tabLabels: { id: Tab; label: string }[] = [
  { id: "theme", label: "Theme" },
  { id: "design", label: "Design" },
  { id: "work", label: "Work" },
];

export default function Studio() {
  const { portfolio, updatePortfolio, error, dismissError } = useArchi();
  const { toast } = useToast();

  const published = useMemo<PortfolioConfig>(
    () => (portfolio ? normalizeConfig(portfolio.config) : configForTheme("obsidian")),
    [portfolio],
  );
  // Saving a draft makes the draft itself the baseline, so the studio stops
  // claiming there are unsaved changes without pretending it was published.
  const savedBaseline = useMemo<PortfolioConfig>(
    () => (portfolio ? normalizeConfig(portfolio.draftConfig ?? portfolio.config) : configForTheme("obsidian")),
    [portfolio],
  );

  const [draft, setDraft] = useState<PortfolioConfig>(() =>
    portfolio ? normalizeConfig(portfolio.draftConfig ?? portfolio.config) : configForTheme("obsidian"),
  );
  const [about, setAbout] = useState(portfolio?.about ?? "");
  const [cover, setCover] = useState(portfolio?.cover ?? "");
  const [tab, setTab] = useState<Tab>("theme");
  const [previewTheme, setPreviewTheme] = useState<PortfolioTheme | null>(null);
  const [device, setDevice] = useState<Device>("desktop");
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Reload the draft if the signed-in student changes (or after a refresh).
  useEffect(() => {
    if (!portfolio) return;
    setDraft(normalizeConfig(portfolio.draftConfig ?? portfolio.config));
    setAbout(portfolio.about);
    setCover(portfolio.cover);
  }, [portfolio?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const dirty = useMemo(() => {
    if (!portfolio) return false;
    return (
      JSON.stringify({ draft, about, cover }) !==
      JSON.stringify({ draft: savedBaseline, about: portfolio.about, cover: portfolio.cover })
    );
  }, [draft, about, cover, savedBaseline, portfolio]);

  const definition = THEME_MAP[draft.theme];
  const palette = paletteOf(draft);

  const previewConfig = useMemo(
    () => (previewTheme ? configForTheme(previewTheme, { featuredProjectIds: draft.featuredProjectIds }) : draft),
    [previewTheme, draft],
  );

  if (!portfolio) {
    return (
      <div className="shell py-24 text-center">
        <p className="text-muted">No portfolio is linked to this account.</p>
      </div>
    );
  }

  const publishedProjects = portfolio.projects.filter((project) => project.status === "published");
  const orderedProjects = draft.featuredProjectIds.length
    ? draft.featuredProjectIds
        .map((id) => publishedProjects.find((project) => project.id === id))
        .filter((project): project is (typeof publishedProjects)[number] => Boolean(project))
    : publishedProjects;

  const previewPortfolio: Portfolio = { ...portfolio, about, cover };

  function applyTheme(theme: PortfolioTheme) {
    setDraft((previous) => configForTheme(theme, { featuredProjectIds: previous.featuredProjectIds }));
    setPreviewTheme(null);
    setTab("design");
  }

  function updateDraft(patch: Partial<PortfolioConfig>) {
    // Editing a control means you are done comparing themes: without this the
    // preview keeps showing the previewed theme and the change looks ignored.
    setPreviewTheme(null);
    setDraft((previous) => normalizeConfig({ ...previous, ...patch }));
  }

  function setPalette(paletteId: string) {
    const next = definition.palettes.find((candidate) => candidate.id === paletteId);
    if (!next) return;
    updateDraft({ palette: next.id, accent: next.accents[0].hex });
  }

  function toggleFeatured(projectId: string) {
    const current = draft.featuredProjectIds.length
      ? draft.featuredProjectIds
      : publishedProjects.map((project) => project.id);
    const next = current.includes(projectId)
      ? current.filter((id) => id !== projectId)
      : [...current, projectId];
    updateDraft({ featuredProjectIds: next });
  }

  function moveFeatured(projectId: string, direction: -1 | 1) {
    const current = draft.featuredProjectIds.length
      ? [...draft.featuredProjectIds]
      : publishedProjects.map((project) => project.id);
    const index = current.indexOf(projectId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= current.length) return;
    const [item] = current.splice(index, 1);
    current.splice(target, 0, item);
    updateDraft({ featuredProjectIds: current });
  }

  async function saveDraft() {
    setSaving(true);
    const { error } = await updatePortfolio(portfolio!.id, {
      draftConfig: draft,
      // Intro and cover are shared profile content, not part of the design.
      about: about.trim(),
      cover,
    });
    setSaving(false);
    if (error) return;
    setAbout(about.trim());
    toast("Draft saved — your published design is unchanged");
  }

  async function publish() {
    setPublishing(true);
    const { error } = await updatePortfolio(portfolio!.id, {
      config: draft,
      draftConfig: null,
      previousConfig: portfolio!.config,
      about: about.trim(),
      cover,
    });
    setPublishing(false);
    setConfirmOpen(false);
    if (error) return;
    setAbout(about.trim());
    toast(`Published — your portfolio now uses ${THEME_MAP[draft.theme].name}`);
  }

  async function discardDraft() {
    setDraft(published);
    setAbout(portfolio!.about);
    setCover(portfolio!.cover);
    setPreviewTheme(null);
    if (!portfolio!.draftConfig) {
      toast("Reverted to the published design");
      return;
    }
    const { error } = await updatePortfolio(portfolio!.id, { draftConfig: null });
    if (!error) toast("Draft discarded — back to the published design");
  }

  async function restorePrevious() {
    if (!portfolio!.previousConfig) return;
    const target = portfolio!.previousConfig;
    setDraft(target);
    setPreviewTheme(null);
    const { error } = await updatePortfolio(portfolio!.id, {
      config: target,
      previousConfig: portfolio!.config,
      draftConfig: null,
    });
    if (error) return;
    toast("Previous published design restored");
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-50 border-b border-stone bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider2 text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dashboard
            </Link>
            <span className="hidden h-4 w-px bg-stone sm:block" />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[15px] font-semibold tracking-tightest">ARCHI</span>
              <span className="hidden font-display text-[10px] uppercase tracking-wider2 text-muted sm:block">
                Portfolio Studio
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 font-display text-[9.5px] uppercase tracking-[0.16em]",
                dirty ? "bg-clay/15 text-clay-deep" : "bg-stone/60 text-muted",
              )}
              role="status"
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", dirty ? "bg-clay" : "bg-muted")} />
              {dirty ? "Unsaved changes" : portfolio.draftConfig ? "Draft saved" : "Live design"}
            </span>
            <Link
              to={`/portfolio/${portfolio.slug}`}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 border border-stone px-3 py-2 font-display text-[10.5px] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:border-ink hover:text-ink sm:inline-flex"
            >
              <Eye className="h-3.5 w-3.5" />
              View live
            </Link>
            <Button size="sm" variant="outline" onClick={saveDraft} disabled={saving || !dirty} className="gap-1.5">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save draft
            </Button>
            {portfolio.previousConfig &&
            JSON.stringify(portfolio.previousConfig) !== JSON.stringify(portfolio.config) ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={restorePrevious}
                className="hidden gap-1.5 lg:inline-flex"
                title="Restore the design that was live before your last publish"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restore previous
              </Button>
            ) : null}
            <Button size="sm" onClick={() => setConfirmOpen(true)} disabled={publishing} className="gap-1.5">
              Publish
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {error ? (
        <div role="alert" className="border-b border-clay/40 bg-clay/10">
          <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-10">
            <p className="text-[12px] leading-relaxed text-clay-deep">Could not save the Studio change: {error}</p>
            <button
              type="button"
              onClick={dismissError}
              className="font-display text-[9.5px] uppercase tracking-[0.14em] text-muted hover:text-ink"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      <div className="mx-auto grid w-full max-w-[1600px] gap-7 px-5 py-7 sm:px-8 lg:grid-cols-[390px_minmax(0,1fr)] lg:px-10">
        {/* ------------------------------------------------------------- rail */}
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-[86px]">
            <div className="border border-stone bg-surface/60">
              <div className="flex border-b border-stone">
                {tabLabels.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-pressed={tab === item.id}
                    className={cn(
                      "flex-1 px-3 py-3 font-display text-[10px] uppercase tracking-[0.16em] transition-colors",
                      tab === item.id ? "bg-ink text-paper" : "text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="max-h-[calc(100vh-220px)] overflow-y-auto p-4">
                {tab === "theme" ? (
                  <div>
                    <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Choose a theme</p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                      Each theme is a different layout, not a recolour. Preview before you commit — selecting only
                      changes your draft.
                    </p>
                    <div className="mt-4 space-y-3">
                      {PORTFOLIO_THEME_LIST.map((theme) => {
                        const active = draft.theme === theme.key;
                        return (
                          <article
                            key={theme.key}
                            className={cn(
                              "border p-3 transition-colors",
                              active ? "border-clay" : "border-stone hover:border-ink/30",
                            )}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h2 className="font-display text-[13.5px] font-medium">{theme.name}</h2>
                                <p className="font-display text-[9px] uppercase tracking-[0.16em] text-muted">
                                  {theme.tagline}
                                </p>
                              </div>
                              {active ? (
                                <span className="inline-flex items-center gap-1 bg-clay/15 px-2 py-1 font-display text-[8.5px] uppercase tracking-[0.14em] text-clay-deep">
                                  <Check className="h-2.5 w-2.5" />
                                  Selected
                                </span>
                              ) : null}
                            </div>

                            <MiniPreview theme={theme.key} portfolio={portfolio} />

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="flex gap-1">
                                {theme.palettes[0].accents.slice(0, 3).map((accent) => (
                                  <span
                                    key={accent.id}
                                    className="h-3 w-3 rounded-full border border-ink/20"
                                    style={{ backgroundColor: accent.hex }}
                                    title={accent.label}
                                  />
                                ))}
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setPreviewTheme(theme.key)}
                                  className="border border-stone px-2.5 py-1.5 font-display text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink"
                                >
                                  Preview
                                </button>
                                <button
                                  type="button"
                                  onClick={() => applyTheme(theme.key)}
                                  className="bg-ink px-2.5 py-1.5 font-display text-[9px] uppercase tracking-[0.12em] text-paper transition-opacity hover:opacity-85"
                                >
                                  Use theme
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {tab === "design" ? (
                  <div className="space-y-7">
                    <section>
                      <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Colour</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        Curated palettes keep contrast readable in every combination.
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {definition.palettes.map((option) => {
                          const active = draft.palette === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setPalette(option.id)}
                              aria-pressed={active}
                              className={cn(
                                "border p-1.5 text-left transition-colors",
                                active ? "border-clay" : "border-stone hover:border-ink/30",
                              )}
                            >
                              <span
                                className="flex h-10 w-full items-end justify-between p-1.5"
                                style={{ backgroundColor: option.bg }}
                              >
                                <span className="h-2 w-5" style={{ backgroundColor: option.text }} />
                                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: option.accents[0].hex }} />
                              </span>
                              <span className="mt-1.5 block font-display text-[9px] uppercase tracking-[0.12em] text-muted">
                                {option.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <p className="mt-4 font-display text-[9px] uppercase tracking-[0.14em] text-muted">Accent</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {palette.accents.map((accent) => (
                          <button
                            key={accent.id}
                            type="button"
                            onClick={() => updateDraft({ accent: accent.hex })}
                            aria-pressed={draft.accent === accent.hex}
                            aria-label={`${accent.label} accent`}
                            title={accent.label}
                            className={cn(
                              "flex items-center gap-2 border px-2 py-1.5 font-display text-[9.5px] uppercase tracking-[0.1em] transition-colors",
                              draft.accent === accent.hex ? "border-clay text-ink" : "border-stone text-muted hover:border-ink/30",
                            )}
                          >
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: accent.hex }} />
                            {accent.label}
                          </button>
                        ))}
                      </div>
                    </section>

                    <section className="border-t border-stone pt-5">
                      <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Typography</p>
                      <div className="mt-3 space-y-3">
                        <label className="block">
                          <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted">Headings</span>
                          <select
                            value={draft.headingFont}
                            onChange={(event) => updateDraft({ headingFont: event.target.value as FontKey })}
                            className="mt-1.5 h-10 w-full border border-stone bg-paper px-2.5 text-[12px] text-ink"
                          >
                            {definition.headingFonts.map((font) => (
                              <option key={font} value={font}>
                                {FONTS[font].label}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="block">
                          <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted">Body</span>
                          <select
                            value={draft.bodyFont}
                            onChange={(event) => updateDraft({ bodyFont: event.target.value as FontKey })}
                            className="mt-1.5 h-10 w-full border border-stone bg-paper px-2.5 text-[12px] text-ink"
                          >
                            {definition.bodyFonts.map((font) => (
                              <option key={font} value={font}>
                                {FONTS[font].label}
                              </option>
                            ))}
                          </select>
                        </label>
                        <div>
                          <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted">Heading scale</span>
                          <div className="mt-1.5 flex">
                            {HEADING_SCALES.map((scale) => (
                              <button
                                key={scale}
                                type="button"
                                onClick={() => updateDraft({ headingScale: scale as HeadingScale })}
                                aria-pressed={draft.headingScale === scale}
                                className={cn(
                                  "flex-1 border border-r-0 border-stone px-2 py-2 font-display text-[9px] uppercase tracking-[0.1em] last:border-r",
                                  draft.headingScale === scale ? "bg-ink text-paper" : "text-muted hover:text-ink",
                                )}
                              >
                                {scale}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="border-t border-stone pt-5">
                      <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Layout</p>
                      <div className="mt-3 space-y-3">
                        <div>
                          <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted">Project gallery</span>
                          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                            {definition.galleries.map((option) => (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => updateDraft({ gallery: option.id })}
                                aria-pressed={draft.gallery === option.id}
                                className={cn(
                                  "border px-2 py-2 font-display text-[9px] uppercase tracking-[0.1em]",
                                  draft.gallery === option.id
                                    ? "border-ink bg-ink text-paper"
                                    : "border-stone text-muted hover:border-ink/30 hover:text-ink",
                                )}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="font-display text-[9px] uppercase tracking-[0.14em] text-muted">Navigation</span>
                          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                            {definition.navigations.map((option) => (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => updateDraft({ navigation: option.id })}
                                aria-pressed={draft.navigation === option.id}
                                className={cn(
                                  "border px-2 py-2 font-display text-[9px] uppercase tracking-[0.1em]",
                                  draft.navigation === option.id
                                    ? "border-ink bg-ink text-paper"
                                    : "border-stone text-muted hover:border-ink/30 hover:text-ink",
                                )}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                ) : null}

                {tab === "work" ? (
                  <div className="space-y-6">
                    <section>
                      <label htmlFor="studio-about" className="font-display text-[10px] uppercase tracking-wider2 text-muted">
                        Introduction
                      </label>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        The paragraph shown near the top of every theme. Profile content is saved with your draft.
                      </p>
                      <textarea
                        id="studio-about"
                        value={about}
                        onChange={(event) => setAbout(event.target.value)}
                        rows={6}
                        className="mt-2 w-full resize-y border border-stone bg-paper px-3 py-2.5 text-[12.5px] leading-relaxed text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
                        placeholder="What you work on, how you work, and what you are looking for."
                      />
                      <p className="mt-1.5 text-[10.5px] text-muted">
                        {about.split(/\s+/).filter(Boolean).length} words · aim for 40–100.
                      </p>
                    </section>

                    <section className="border-t border-stone pt-5">
                      <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Cover image</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        Your portfolio cover, or a plate from one of your projects. Saved with your draft.
                      </p>
                      <div className="mt-3 grid grid-cols-4 gap-1.5">
                        {Array.from(
                          new Set([
                            ...coverOptions,
                            ...publishedProjects.map((project) => project.cover).filter(Boolean),
                          ]),
                        ).map((src) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setCover(src)}
                            aria-pressed={cover === src}
                            aria-label="Use as portfolio cover"
                            className={cn(
                              "relative aspect-[4/3] overflow-hidden border-2 transition-all",
                              cover === src ? "border-clay" : "border-transparent opacity-70 hover:opacity-100",
                            )}
                          >
                            <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                            {cover === src ? (
                              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center bg-clay text-paper">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    </section>

                    <section className="border-t border-stone pt-5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-[10px] uppercase tracking-wider2 text-muted">Featured projects</p>
                        {draft.featuredProjectIds.length ? (
                          <button
                            type="button"
                            onClick={() => updateDraft({ featuredProjectIds: [] })}
                            className="font-display text-[9px] uppercase tracking-[0.12em] text-clay-deep hover:underline"
                          >
                            Include all
                          </button>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        Choose what appears, and in which order. All published work is shown until you change this list.
                      </p>
                      {publishedProjects.length === 0 ? (
                        <p className="mt-3 border border-dashed border-stone p-3 text-[11.5px] text-muted">
                          Publish a project first — it will appear here.
                        </p>
                      ) : (
                        <ul className="mt-3 space-y-1.5">
                          {publishedProjects.map((project) => {
                            const order = draft.featuredProjectIds.length ? draft.featuredProjectIds : publishedProjects.map((item) => item.id);
                            const included = order.includes(project.id);
                            const position = order.indexOf(project.id);
                            return (
                              <li
                                key={project.id}
                                className="flex items-center gap-2 border border-stone px-2 py-1.5"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleFeatured(project.id)}
                                  aria-pressed={included}
                                  aria-label={`${included ? "Remove" : "Include"} ${project.title}`}
                                  className={cn(
                                    "flex h-4 w-4 shrink-0 items-center justify-center border",
                                    included ? "border-clay bg-clay text-paper" : "border-ink/25",
                                  )}
                                >
                                  {included ? <Check className="h-2.5 w-2.5" /> : null}
                                </button>
                                <span className={cn("min-w-0 flex-1 truncate text-[11.5px]", included ? "text-ink/80" : "text-muted line-through")}>
                                  {project.title}
                                </span>
                                {included ? (
                                  <>
                                    <span className="font-display text-[9.5px] tabular-nums text-muted">
                                      {String(position + 1).padStart(2, "0")}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => moveFeatured(project.id, -1)}
                                      aria-label={`Move ${project.title} up`}
                                      className="p-0.5 text-muted hover:text-ink"
                                    >
                                      <ChevronUp className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => moveFeatured(project.id, 1)}
                                      aria-label={`Move ${project.title} down`}
                                      className="p-0.5 text-muted hover:text-ink"
                                    >
                                      <ChevronDown className="h-3.5 w-3.5" />
                                    </button>
                                  </>
                                ) : null}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                      <p className="mt-2 text-[10.5px] leading-relaxed text-muted">
                        Showing {orderedProjects.length} of {publishedProjects.length} published projects.
                      </p>
                    </section>
                  </div>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-stone p-3">
                <button
                  type="button"
                  onClick={discardDraft}
                  disabled={!portfolio.draftConfig && !dirty}
                  className="inline-flex items-center gap-1.5 font-display text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink disabled:opacity-40"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                  Discard draft
                </button>
                <Button size="sm" variant="outline" onClick={saveDraft} disabled={saving || !dirty} className="gap-1.5">
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                  Save draft
                </Button>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 border border-stone p-3">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <p className="text-[10.5px] leading-relaxed text-muted">
                Draft changes are private. Visitors keep seeing your published design until you press Publish.
              </p>
            </div>
          </div>
        </aside>

        {/* ---------------------------------------------------------- preview */}
        <section className="min-w-0">
          <div className="lg:sticky lg:top-[86px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-stone bg-surface/60 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Eye className="h-3.5 w-3.5 text-muted" />
                <p className="font-display text-[10px] uppercase tracking-[0.14em] text-ink/70">
                  {previewTheme ? `Previewing ${THEME_MAP[previewTheme].name}` : "Draft preview"}
                </p>
                <span className="font-display text-[9.5px] uppercase tracking-[0.1em] text-muted">
                  {THEME_MAP[previewConfig.theme].name} · {paletteOf(previewConfig).label}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {previewTheme ? (
                  <>
                    <button
                      type="button"
                      onClick={() => applyTheme(previewTheme)}
                      className="mr-1 bg-ink px-2.5 py-1.5 font-display text-[9px] uppercase tracking-[0.12em] text-paper hover:opacity-85"
                    >
                      Use theme
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTheme(null)}
                      className="mr-1 p-1.5 text-muted hover:text-ink"
                      aria-label="Exit preview"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : null}
                {(Object.keys(devices) as Device[]).map((key) => {
                  const DeviceIcon = devices[key].icon;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDevice(key)}
                      aria-pressed={device === key}
                      aria-label={`${devices[key].label} preview`}
                      title={`${devices[key].label} preview`}
                      className={cn(
                        "p-2 transition-colors",
                        device === key ? "bg-ink text-paper" : "text-muted hover:text-ink",
                      )}
                    >
                      <DeviceIcon className="h-3.5 w-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <PreviewFrame device={device}>
              <PortfolioRenderer portfolio={previewPortfolio} config={previewConfig} />
            </PreviewFrame>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10.5px] text-muted">
                {devices[device].label} · {devices[device].width}px · preview uses your real profile and projects.
              </p>
              <Link
                to={`/portfolio/${portfolio.slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-muted hover:text-ink"
              >
                Open published portfolio
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {confirmOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="publish-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md border border-stone bg-paper p-6"
            >
              <p className="eyebrow">Portfolio Studio</p>
              <h2 id="publish-title" className="mt-2 text-[22px] font-medium">
                Publish this design?
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                Your public page will switch to <strong className="font-medium text-ink">{THEME_MAP[draft.theme].name}</strong> with the{" "}
                {palette.label.toLowerCase()} palette. Your current published design is replaced — you can still change it
                again afterwards.
              </p>
              <div className="mt-4 space-y-1.5 border border-stone bg-surface/60 p-3 text-[11.5px] text-muted">
                {portfolio.visibility === "draft" ? (
                  <p>
                    <span className="text-clay-deep">This portfolio is still private.</span> Publishing the design does
                    not publish the page — set visibility to Public in{" "}
                    <Link to="/dashboard/account" className="underline underline-offset-4 hover:text-ink">
                      Contact &amp; visibility
                    </Link>
                    , or the URL keeps showing a 404.
                  </p>
                ) : (
                  <p>
                    Visibility: <span className="text-ink/80">{portfolio.visibility}</span> — change it in{" "}
                    <Link to="/dashboard/account" className="underline underline-offset-4 hover:text-ink">
                      Contact &amp; visibility
                    </Link>
                    .
                  </p>
                )}
                <p>
                  {orderedProjects.length} {orderedProjects.length === 1 ? "project" : "projects"} included · {definition.galleries.find((gallery) => gallery.id === draft.gallery)?.label}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-end gap-2">
                <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={publish} disabled={publishing} className="gap-2">
                  {publishing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Publish portfolio
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MiniPreview({ theme, portfolio }: { theme: PortfolioTheme; portfolio: Portfolio }) {
  const config = useMemo(() => configForTheme(theme), [theme]);
  return (
    <div className="relative mt-3 h-[168px] overflow-hidden border border-stone/80 bg-surface" aria-hidden="true">
      <div className="pointer-events-none absolute left-1/2 top-0 w-[1060px] origin-top" style={{ transform: "translateX(-50%) scale(0.28)" }}>
        <PortfolioRenderer portfolio={portfolio} config={config} preview />
      </div>
    </div>
  );
}

function PreviewFrame({ device, children }: { device: Device; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const { width, height } = devices[device];
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = holder.current;
    if (!element) return;
    const update = () => setScale(Math.min(1, element.clientWidth / width));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={holder}
      className="relative overflow-hidden border border-stone bg-surface"
      style={{ height: Math.round(height * scale) }}
    >
      <div
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          transition: reduce ? undefined : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="overflow-y-auto overflow-x-hidden"
      >
        {children}
      </div>
    </div>
  );
}
