export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Interior Design",
  "Urban Planning",
  "Landscape Architecture",
  "3D Visualization",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const SOFTWARE_OPTIONS = [
  "AutoCAD",
  "Revit",
  "SketchUp",
  "Lumion",
  "3ds Max",
  "Rhino",
  "V-Ray",
  "Enscape",
  "Photoshop",
  "Illustrator",
  "InDesign",
  "Archicad",
] as const;

export const ACADEMIC_LEVELS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year",
  "Graduate",
  "Postgraduate",
] as const;

export type AcademicLevel = (typeof ACADEMIC_LEVELS)[number];

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: number;
  location?: string;
  summary: string;
  description: string;
  concept?: string;
  objectives?: string[];
  tools: string[];
  role: string;
  cover: string;
  images: string[];
  status: "published" | "draft";
}

export interface EducationEntry {
  id: string;
  program: string;
  institution: string;
  startYear: number;
  endYear: number | null;
  detail?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  startYear: number;
  endYear: number | null;
  detail?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  linkedin?: string;
  behance?: string;
  website?: string;
  location?: string;
}

export type Visibility = "public" | "unlisted" | "draft";

/**
 * A portfolio theme is one word in the database and nothing else: the wash and
 * the accent are pure CSS, so a student's customisation costs no storage and
 * no image bandwidth. Add a theme here and a matching block in index.css.
 */
export const PORTFOLIO_THEMES = [
  { key: "studio", label: "Studio", description: "The Archi default: warm paper, clay accents.", paper: "#F7F6F2", accent: "#B66C50" },
  { key: "blueprint", label: "Blueprint", description: "Cool drafting paper over a fine CAD grid.", paper: "#EDF1F5", accent: "#3E5F8A" },
  { key: "terracotta", label: "Terracotta", description: "Sun-warmed clay wash with a stippled grain.", paper: "#F7EFE6", accent: "#A8553B" },
  { key: "forest", label: "Forest", description: "Soft sage with quiet diagonal rulings.", paper: "#EFF1E8", accent: "#4C6349" },
  { key: "graphite", label: "Graphite", description: "Neutral grey under a dense pencil grid.", paper: "#F2F2F0", accent: "#4A4A47" },
  { key: "mono", label: "Mono", description: "Gallery white, nothing but the work.", paper: "#FBFBFA", accent: "#585855" },
] as const;

export type PortfolioTheme = (typeof PORTFOLIO_THEMES)[number]["key"];

export interface Portfolio {
  id: string;
  slug: string;
  name: string;
  title: string;
  university: string;
  level: AcademicLevel;
  graduationYear: number;
  location: string;
  about: string;
  cover: string;
  specializations: ProjectCategory[];
  software: string[];
  skills: string[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  contact: ContactInfo;
  projects: Project[];
  featured: boolean;
  visibility: Visibility;
  theme?: PortfolioTheme;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  portfolioId: string;
  createdAt: string;
}
