import type { PortfolioConfig } from "@/portfolio/config";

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
  /** Published Portfolio Studio design. */
  config: PortfolioConfig;
  /** Private work-in-progress design; null when there is nothing unpublished. */
  draftConfig: PortfolioConfig | null;
  /** The design that was live before the last publish, for one-step undo. */
  previousConfig: PortfolioConfig | null;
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
