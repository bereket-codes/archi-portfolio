import type { CSSProperties } from "react";

/**
 * Portfolio Studio configuration.
 *
 * A portfolio's design is one JSON document per student: which theme, which
 * palette and accent, fonts, heading scale, gallery/navigation variants and
 * the ordered list of featured projects. Colours are applied as CSS variables
 * (see `paletteStyle`), so a theme costs nothing in storage or image
 * bandwidth and any combination the studio offers is readable by construction.
 */

export const THEME_KEYS = ["obsidian", "atelier", "monolith", "canvas", "nocturne"] as const;
export type PortfolioTheme = (typeof THEME_KEYS)[number];

export const HEADING_SCALES = ["compact", "balanced", "grand"] as const;
export type HeadingScale = (typeof HEADING_SCALES)[number];

export const FONTS = {
  manrope: { label: "Manrope", className: "font-display" },
  inter: { label: "Inter", className: "font-sans" },
  playfair: { label: "Playfair Display", className: "font-editorial" },
  instrument: { label: "Instrument Serif", className: "font-instrument" },
  grotesk: { label: "Space Grotesk", className: "font-grotesk" },
} as const;

export type FontKey = keyof typeof FONTS;

export function fontClass(key: FontKey) {
  return FONTS[key]?.className ?? FONTS.inter.className;
}

export interface AccentOption {
  id: string;
  label: string;
  hex: string;
}

export interface Palette {
  id: string;
  label: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  line: string;
  accents: AccentOption[];
}

export interface ThemeDefinition {
  key: PortfolioTheme;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  palettes: Palette[];
  headingFonts: FontKey[];
  bodyFonts: FontKey[];
  defaultHeadingFont: FontKey;
  defaultBodyFont: FontKey;
  galleries: { id: string; label: string }[];
  defaultGallery: string;
  navigations: { id: string; label: string }[];
  defaultNavigation: string;
}

export const PORTFOLIO_THEME_LIST: ThemeDefinition[] = [
  {
    key: "obsidian",
    name: "Obsidian",
    tagline: "Minimal architectural luxury",
    description:
      "A quiet, gallery-like presentation built around large plates of work. Restrained accents and generous space let the drawings carry the page.",
    bestFor: "Professional, minimal portfolios",
    palettes: [
      {
        id: "charcoal",
        label: "Charcoal",
        bg: "#1B1C19",
        surface: "#252623",
        text: "#F0EDE5",
        muted: "#A9A59B",
        line: "#33342F",
        accents: [
          { id: "terracotta", label: "Terracotta", hex: "#D08A6B" },
          { id: "bronze", label: "Bronze", hex: "#C2A377" },
          { id: "olive", label: "Olive", hex: "#A3AA86" },
        ],
      },
      {
        id: "basalt",
        label: "Basalt",
        bg: "#202220",
        surface: "#2A2C29",
        text: "#EDEBE3",
        muted: "#A3A199",
        line: "#383A35",
        accents: [
          { id: "clay", label: "Clay", hex: "#D18D6D" },
          { id: "sand", label: "Sand", hex: "#C9BCA2" },
          { id: "slate", label: "Slate", hex: "#A3B0A9" },
        ],
      },
      {
        id: "ink",
        label: "Ink",
        bg: "#17181A",
        surface: "#212326",
        text: "#EFEDE6",
        muted: "#A2A0A0",
        line: "#2E3135",
        accents: [
          { id: "copper", label: "Copper", hex: "#CE8F6E" },
          { id: "brass", label: "Brass", hex: "#C7A97C" },
          { id: "fog", label: "Fog", hex: "#AFB6BA" },
        ],
      },
    ],
    headingFonts: ["grotesk", "manrope", "instrument", "playfair"],
    bodyFonts: ["inter", "manrope"],
    defaultHeadingFont: "grotesk",
    defaultBodyFont: "inter",
    galleries: [
      { id: "plates", label: "Full plates" },
      { id: "grid", label: "Structured grid" },
    ],
    defaultGallery: "plates",
    navigations: [
      { id: "minimal", label: "Minimal bar" },
      { id: "centered", label: "Centred mark" },
    ],
    defaultNavigation: "minimal",
  },
  {
    key: "atelier",
    name: "Atelier",
    tagline: "Architectural editorial",
    description:
      "A magazine spread: serif headlines, asymmetric columns and long captions. Projects read as features rather than cards.",
    bestFor: "Publication-style portfolios",
    palettes: [
      {
        id: "umber",
        label: "Umber",
        bg: "#221B16",
        surface: "#2C241E",
        text: "#F4ECDF",
        muted: "#B8A895",
        line: "#3C3129",
        accents: [
          { id: "terracotta", label: "Terracotta", hex: "#D18A5E" },
          { id: "ochre", label: "Ochre", hex: "#C9A264" },
          { id: "wine", label: "Wine", hex: "#B9746A" },
        ],
      },
      {
        id: "walnut",
        label: "Walnut",
        bg: "#2A211B",
        surface: "#342A22",
        text: "#F2E9DC",
        muted: "#BCAD9A",
        line: "#44372C",
        accents: [
          { id: "clay", label: "Clay", hex: "#D38762" },
          { id: "olive", label: "Olive", hex: "#AEB183" },
          { id: "rose", label: "Rose", hex: "#C89487" },
        ],
      },
      {
        id: "paper",
        label: "Paper",
        bg: "#F2EBE0",
        surface: "#E7DDCD",
        text: "#2A211B",
        muted: "#6F6357",
        line: "#D3C5B1",
        accents: [
          { id: "ink", label: "Ink", hex: "#4A3B2F" },
          { id: "rust", label: "Rust", hex: "#9C563C" },
          { id: "olive", label: "Olive", hex: "#66704F" },
        ],
      },
    ],
    headingFonts: ["playfair", "instrument", "manrope"],
    bodyFonts: ["inter", "manrope"],
    defaultHeadingFont: "playfair",
    defaultBodyFont: "inter",
    galleries: [
      { id: "editorial", label: "Editorial features" },
      { id: "spread", label: "Magazine spread" },
    ],
    defaultGallery: "editorial",
    navigations: [
      { id: "masthead", label: "Masthead" },
      { id: "minimal", label: "Minimal bar" },
    ],
    defaultNavigation: "masthead",
  },
  {
    key: "monolith",
    name: "Monolith",
    tagline: "Structured archive",
    description:
      "A numbered, filterable archive with technical metadata. Built for bodies of work that need order more than atmosphere.",
    bestFor: "Many technical or academic projects",
    palettes: [
      {
        id: "graphite",
        label: "Graphite",
        bg: "#1E1F1D",
        surface: "#272824",
        text: "#E9E7E0",
        muted: "#9E9C94",
        line: "#34352F",
        accents: [
          { id: "stone", label: "Stone", hex: "#C6BCA9" },
          { id: "clay", label: "Clay", hex: "#C58A67" },
          { id: "moss", label: "Moss", hex: "#9BA487" },
        ],
      },
      {
        id: "concrete",
        label: "Concrete",
        bg: "#292A26",
        surface: "#33342F",
        text: "#EEECE5",
        muted: "#A8A69D",
        line: "#41423A",
        accents: [
          { id: "sand", label: "Sand", hex: "#CFC2A7" },
          { id: "oxide", label: "Oxide", hex: "#C88866" },
          { id: "steel", label: "Steel", hex: "#AEB9BE" },
        ],
      },
      {
        id: "shadow",
        label: "Shadow",
        bg: "#151614",
        surface: "#1F201D",
        text: "#E7E5DE",
        muted: "#97958D",
        line: "#2B2C27",
        accents: [
          { id: "talc", label: "Talc", hex: "#CFC8B8" },
          { id: "ember", label: "Ember", hex: "#CB8F6B" },
          { id: "ash", label: "Ash", hex: "#A6AFA1" },
        ],
      },
    ],
    headingFonts: ["grotesk", "manrope"],
    bodyFonts: ["inter", "grotesk"],
    defaultHeadingFont: "manrope",
    defaultBodyFont: "inter",
    galleries: [
      { id: "index", label: "Index rows" },
      { id: "grid", label: "Numbered grid" },
    ],
    defaultGallery: "index",
    navigations: [
      { id: "index", label: "Archive bar" },
      { id: "minimal", label: "Minimal bar" },
    ],
    defaultNavigation: "index",
  },
  {
    key: "canvas",
    name: "Canvas",
    tagline: "Experimental and artistic",
    description:
      "Overlapping images, tilted labels and an irregular composition. A portfolio that behaves like a studio wall rather than a website.",
    bestFor: "Artistic, unconventional work",
    palettes: [
      {
        id: "olive",
        label: "Olive",
        bg: "#1E231A",
        surface: "#282E22",
        text: "#F1EFDF",
        muted: "#ACB29A",
        line: "#353C2D",
        accents: [
          { id: "terracotta", label: "Terracotta", hex: "#D98A5F" },
          { id: "ochre", label: "Ochre", hex: "#D0B173" },
          { id: "sage", label: "Sage", hex: "#A9B896" },
        ],
      },
      {
        id: "umber",
        label: "Umber",
        bg: "#241E18",
        surface: "#2F271F",
        text: "#F4EDE1",
        muted: "#B6A996",
        line: "#3E3329",
        accents: [
          { id: "clay", label: "Clay", hex: "#D0855D" },
          { id: "sand", label: "Sand", hex: "#D2BE98" },
          { id: "plum", label: "Plum", hex: "#AE8278" },
        ],
      },
      {
        id: "ash",
        label: "Ash",
        bg: "#232421",
        surface: "#2D2E2A",
        text: "#EFEDE4",
        muted: "#AAA79C",
        line: "#3A3B34",
        accents: [
          { id: "brick", label: "Brick", hex: "#CE8466" },
          { id: "linen", label: "Linen", hex: "#D2C6AC" },
          { id: "moss", label: "Moss", hex: "#A2AB8D" },
        ],
      },
    ],
    headingFonts: ["instrument", "playfair", "grotesk", "manrope"],
    bodyFonts: ["manrope", "inter"],
    defaultHeadingFont: "instrument",
    defaultBodyFont: "manrope",
    galleries: [
      { id: "collage", label: "Collage" },
      { id: "columns", label: "Columns" },
    ],
    defaultGallery: "collage",
    navigations: [
      { id: "float", label: "Floating mark" },
      { id: "minimal", label: "Minimal bar" },
    ],
    defaultNavigation: "float",
  },
  {
    key: "nocturne",
    name: "Nocturne",
    tagline: "Cinematic experience",
    description:
      "Full-bleed imagery, a near-black stage and slow parallax. Made for portfolios where the renders are the argument.",
    bestFor: "High-quality renders and visualisation",
    palettes: [
      {
        id: "noir",
        label: "Noir",
        bg: "#101110",
        surface: "#1A1B18",
        text: "#EFECE3",
        muted: "#9C988F",
        line: "#292A25",
        accents: [
          { id: "bronze", label: "Bronze", hex: "#C79C6A" },
          { id: "amber", label: "Amber", hex: "#CFA871" },
          { id: "bone", label: "Bone", hex: "#D6CDBA" },
        ],
      },
      {
        id: "midnight",
        label: "Midnight",
        bg: "#12161A",
        surface: "#1C2126",
        text: "#ECEEEF",
        muted: "#98A0A4",
        line: "#283036",
        accents: [
          { id: "bronze", label: "Bronze", hex: "#CBA97A" },
          { id: "copper", label: "Copper", hex: "#CB9776" },
          { id: "silver", label: "Silver", hex: "#B7C0C5" },
        ],
      },
      {
        id: "ember",
        label: "Ember",
        bg: "#1A1512",
        surface: "#241C17",
        text: "#F2E8DA",
        muted: "#AD9F8D",
        line: "#33281F",
        accents: [
          { id: "brass", label: "Brass", hex: "#CBAA73" },
          { id: "rust", label: "Rust", hex: "#C57A57" },
          { id: "sand", label: "Sand", hex: "#D2C09C" },
        ],
      },
    ],
    headingFonts: ["playfair", "grotesk", "manrope", "instrument"],
    bodyFonts: ["inter", "manrope"],
    defaultHeadingFont: "playfair",
    defaultBodyFont: "inter",
    galleries: [
      { id: "cinema", label: "Full-bleed scenes" },
      { id: "reel", label: "Horizontal reel" },
    ],
    defaultGallery: "cinema",
    navigations: [
      { id: "overlay", label: "Overlay" },
      { id: "minimal", label: "Minimal bar" },
    ],
    defaultNavigation: "overlay",
  },
];

export const THEME_MAP = Object.fromEntries(
  PORTFOLIO_THEME_LIST.map((theme) => [theme.key, theme]),
) as Record<PortfolioTheme, ThemeDefinition>;

export interface PortfolioConfig {
  theme: PortfolioTheme;
  palette: string;
  accent: string;
  headingFont: FontKey;
  bodyFont: FontKey;
  headingScale: HeadingScale;
  gallery: string;
  navigation: string;
  featuredProjectIds: string[];
}

export const DEFAULT_CONFIG: PortfolioConfig = {
  theme: "obsidian",
  palette: "charcoal",
  accent: "#D08A6B",
  headingFont: "grotesk",
  bodyFont: "inter",
  headingScale: "balanced",
  gallery: "plates",
  navigation: "minimal",
  featuredProjectIds: [],
};

/** Existing rows only carry the old one-word theme, so map those forward. */
const LEGACY_THEMES: Record<string, PortfolioTheme> = {
  studio: "obsidian",
  blueprint: "monolith",
  terracotta: "atelier",
  forest: "canvas",
  graphite: "monolith",
  mono: "nocturne",
  obsidian: "obsidian",
  atelier: "atelier",
  monolith: "monolith",
  canvas: "canvas",
  nocturne: "nocturne",
};

export function isThemeKey(value: unknown): value is PortfolioTheme {
  return typeof value === "string" && (THEME_KEYS as readonly string[]).includes(value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function paletteOf(config: PortfolioConfig): Palette {
  const theme = THEME_MAP[config.theme] ?? THEME_MAP.obsidian;
  return theme.palettes.find((palette) => palette.id === config.palette) ?? theme.palettes[0];
}

/** Falls back through the theme, then the palette, then its first accent. */
export function normalizeConfig(raw: unknown, legacyTheme?: string | null): PortfolioConfig {
  const input = isObject(raw) ? raw : {};
  const fallback = LEGACY_THEMES[String(legacyTheme ?? "").toLowerCase()] ?? "obsidian";
  // A config written before the theme split can carry an old one-word name in
  // its own JSON, not only in the legacy column, so map both.
  const requested = typeof input.theme === "string" ? input.theme.toLowerCase() : "";
  const theme = isThemeKey(requested) ? requested : (LEGACY_THEMES[requested] ?? fallback);
  return normalizeForTheme(theme, input);
}

export function normalizeForTheme(theme: PortfolioTheme, input: Record<string, unknown> = {}): PortfolioConfig {
  const definition = THEME_MAP[theme];
  const palette =
    definition.palettes.find((candidate) => candidate.id === input.palette) ?? definition.palettes[0];
  const requestedAccent = String(input.accent ?? "");
  const accent =
    palette.accents.find((candidate) => candidate.hex.toLowerCase() === requestedAccent.toLowerCase()) ??
    palette.accents.find((candidate) => candidate.id === requestedAccent) ??
    palette.accents[0];

  const headingFont = definition.headingFonts.includes(input.headingFont as FontKey)
    ? (input.headingFont as FontKey)
    : definition.defaultHeadingFont;
  const bodyFont = definition.bodyFonts.includes(input.bodyFont as FontKey)
    ? (input.bodyFont as FontKey)
    : definition.defaultBodyFont;
  const headingScale = (HEADING_SCALES as readonly string[]).includes(String(input.headingScale))
    ? (input.headingScale as HeadingScale)
    : "balanced";
  const gallery = definition.galleries.some((candidate) => candidate.id === input.gallery)
    ? String(input.gallery)
    : definition.defaultGallery;
  const navigation = definition.navigations.some((candidate) => candidate.id === input.navigation)
    ? String(input.navigation)
    : definition.defaultNavigation;
  const featuredProjectIds = Array.isArray(input.featuredProjectIds)
    ? input.featuredProjectIds.filter((id): id is string => typeof id === "string")
    : [];

  return {
    theme,
    palette: palette.id,
    accent: accent.hex,
    headingFont,
    bodyFont,
    headingScale,
    gallery,
    navigation,
    featuredProjectIds,
  };
}

/** Starting configuration for a theme, carrying the featured work across. */
export function configForTheme(theme: PortfolioTheme, keep?: Partial<PortfolioConfig>): PortfolioConfig {
  const definition = THEME_MAP[theme];
  const palette = definition.palettes[0];
  return normalizeForTheme(theme, {
    ...keep,
    theme,
    palette: palette.id,
    accent: palette.accents[0].hex,
    headingFont: definition.defaultHeadingFont,
    bodyFont: definition.defaultBodyFont,
    gallery: definition.defaultGallery,
    navigation: definition.defaultNavigation,
  });
}

function rgbTriplet(hex: string) {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value;
  const number = Number.parseInt(full, 16);
  if (!Number.isFinite(number)) return "32 33 31";
  return `${(number >> 16) & 255} ${(number >> 8) & 255} ${number & 255}`;
}

/** The variables every theme layout reads through Tailwind's `pf-*` colors. */
export function paletteStyle(config: PortfolioConfig): CSSProperties {
  const palette = paletteOf(config);
  return {
    ["--pf-bg-rgb" as string]: rgbTriplet(palette.bg),
    ["--pf-surface-rgb" as string]: rgbTriplet(palette.surface),
    ["--pf-text-rgb" as string]: rgbTriplet(palette.text),
    ["--pf-muted-rgb" as string]: rgbTriplet(palette.muted),
    ["--pf-line-rgb" as string]: rgbTriplet(palette.line),
    ["--pf-accent-rgb" as string]: rgbTriplet(config.accent),
    backgroundColor: palette.bg,
    color: palette.text,
  };
}

/** Order featured work first, keeping the rest in the student's chosen order. */
export function orderProjects<T extends { id: string }>(projects: T[], featuredIds: string[]): T[] {
  if (featuredIds.length === 0) return projects;
  const chosen = featuredIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is T => Boolean(project));
  // If every chosen id has since been deleted or unpublished, fall back to the
  // full set rather than publishing an empty portfolio.
  return chosen.length ? chosen : projects;
}
