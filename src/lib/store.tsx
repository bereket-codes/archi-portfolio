import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { CONFIG_ERROR, isSupabaseConfigured, supabase } from "./supabase";
import { SEED_PORTFOLIOS } from "./seed";
import { normalizeConfig } from "@/portfolio/config";
import type {
  AcademicLevel,
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
  Portfolio,
  Project,
  ProjectCategory,
  User,
  Visibility,
} from "./types";

/* ------------------------------------------------------------------ rows */

interface ProjectRow {
  id: string;
  portfolio_id: string;
  title: string;
  category: string;
  year: number;
  location: string | null;
  summary: string;
  description: string;
  concept: string | null;
  objectives: string[] | null;
  tools: string[] | null;
  role: string;
  cover: string;
  images: string[] | null;
  status: "published" | "draft";
  created_at: string;
  updated_at: string;
}

interface PortfolioRow {
  id: string;
  owner_id: string | null;
  slug: string;
  name: string;
  title: string;
  university: string;
  level: string;
  graduation_year: number;
  location: string;
  about: string;
  cover: string;
  specializations: string[] | null;
  software: string[] | null;
  skills: string[] | null;
  education: EducationEntry[] | null;
  experience: ExperienceEntry[] | null;
  contact: ContactInfo | null;
  featured: boolean;
  visibility: Visibility;
  theme: string | null;
  config: unknown;
  draft_config: unknown;
  previous_config: unknown;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
  projects?: ProjectRow[];
}

function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    category: row.category as ProjectCategory,
    year: row.year,
    location: row.location ?? undefined,
    summary: row.summary,
    description: row.description,
    concept: row.concept ?? undefined,
    objectives: row.objectives ?? undefined,
    tools: row.tools ?? [],
    role: row.role,
    cover: row.cover,
    images: row.images ?? [],
    status: row.status,
  };
}

function toPortfolio(row: PortfolioRow): Portfolio {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    title: row.title,
    university: row.university,
    level: row.level as AcademicLevel,
    graduationYear: row.graduation_year,
    location: row.location,
    about: row.about,
    cover: row.cover,
    specializations: (row.specializations ?? []) as ProjectCategory[],
    software: row.software ?? [],
    skills: row.skills ?? [],
    education: row.education ?? [],
    experience: row.experience ?? [],
    contact: row.contact ?? { email: "" },
    projects: (row.projects ?? [])
      .slice()
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map(toProject),
    featured: row.featured,
    visibility: row.visibility,
    config: normalizeConfig(row.config, row.theme),
    draftConfig: row.draft_config ? normalizeConfig(row.draft_config, row.theme) : null,
    previousConfig: row.previous_config ? normalizeConfig(row.previous_config, row.theme) : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Only the keys the portfolio form can change. */
function toPortfolioPatch(patch: Partial<Portfolio>) {
  const row: Record<string, unknown> = {};
  if (patch.slug !== undefined) row.slug = patch.slug;
  if (patch.name !== undefined) row.name = patch.name;
  if (patch.title !== undefined) row.title = patch.title;
  if (patch.university !== undefined) row.university = patch.university;
  if (patch.level !== undefined) row.level = patch.level;
  if (patch.graduationYear !== undefined) row.graduation_year = patch.graduationYear;
  if (patch.location !== undefined) row.location = patch.location;
  if (patch.about !== undefined) row.about = patch.about;
  if (patch.cover !== undefined) row.cover = patch.cover;
  if (patch.specializations !== undefined) row.specializations = patch.specializations;
  if (patch.software !== undefined) row.software = patch.software;
  if (patch.skills !== undefined) row.skills = patch.skills;
  if (patch.education !== undefined) row.education = patch.education;
  if (patch.experience !== undefined) row.experience = patch.experience;
  if (patch.contact !== undefined) row.contact = patch.contact;
  if (patch.visibility !== undefined) row.visibility = patch.visibility;
  if (patch.config !== undefined) row.config = patch.config;
  if (patch.draftConfig !== undefined) row.draft_config = patch.draftConfig;
  if (patch.previousConfig !== undefined) row.previous_config = patch.previousConfig;
  return row;
}

function toProjectRow(portfolioId: string, project: Project) {
  return {
    id: project.id,
    portfolio_id: portfolioId,
    title: project.title,
    category: project.category,
    year: project.year,
    location: project.location ?? null,
    summary: project.summary,
    description: project.description,
    concept: project.concept ?? null,
    objectives: project.objectives ?? [],
    tools: project.tools,
    role: project.role,
    cover: project.cover,
    images: project.images,
    status: project.status,
  };
}

/* --------------------------------------------------------------- errors */

interface DbError {
  code?: string;
  message: string;
}

function friendlyError(error: DbError) {
  if (error.code === "23505" && /slug/i.test(error.message)) {
    return "That portfolio URL is already taken. Choose another one.";
  }
  if (error.code === "42501" || /row-level security/i.test(error.message)) {
    return "You do not have permission to change this. Sign in again and retry.";
  }
  if (/jwt/i.test(error.message)) {
    return "Your session expired. Sign in again.";
  }
  return error.message;
}

function authError(message: string) {
  switch (message) {
    case "Invalid login credentials":
      return "Incorrect email or password.";
    case "Email not confirmed":
      return "Confirm your email first — the link is in your inbox.";
    case "User already registered":
      return "An account already exists with this email address.";
    case "Auth session missing!":
      return "That reset link has expired. Request a new one.";
    default:
      if (/rate limit|only request this after/i.test(message)) {
        return "Too many emails sent. Supabase's built-in sender allows 2 per hour — wait a few minutes and try again.";
      }
      return message;
  }
}

/* --------------------------------------------------------------- context */

interface ArchiContextValue {
  ready: boolean;
  portfolios: Portfolio[];
  user: User | null;
  portfolio: Portfolio | null;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ error?: string; needsConfirmation?: boolean }>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<{ error?: string }>;
  setNewPassword: (password: string) => Promise<{ error?: string }>;
  resendVerification: () => Promise<{ error?: string }>;
  getPortfolioBySlug: (slug: string) => Portfolio | undefined;
  updatePortfolio: (portfolioId: string, patch: Partial<Portfolio>) => Promise<{ error?: string }>;
  saveProject: (portfolioId: string, project: Project) => Promise<{ error?: string }>;
  deleteProject: (portfolioId: string, projectId: string) => Promise<{ error?: string }>;
  error: string | null;
  dismissError: () => void;
}

const ArchiContext = createContext<ArchiContextValue | null>(null);

export function ArchiProvider({ children }: { children: ReactNode }) {
  // Without credentials the app still browses the bundled sample portfolios,
  // so a preview deployment without secrets is not a blank page.
  const [portfolios, setPortfolios] = useState<Portfolio[]>(isSupabaseConfigured ? [] : SEED_PORTFOLIOS);
  const [ownPortfolio, setOwnPortfolio] = useState<Portfolio | null>(null);
  const [authUser, setAuthUser] = useState<SupabaseUser | null>(null);
  const [ready, setReady] = useState(!isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const dismissError = useCallback(() => setError(null), []);

  /** Every non-draft portfolio, with its projects. Powers Explore and the home page. */
  const refreshPublic = useCallback(async () => {
    // Public rows never fetch draft_config: private studio drafts stay private.
    const { data, error: queryError } = await supabase
      .from("portfolios")
      .select(
        "id, owner_id, slug, name, title, university, level, graduation_year, location, about, cover, specializations, software, skills, education, experience, contact, featured, visibility, theme, config, is_demo, created_at, updated_at, projects(*)",
      )
      .neq("visibility", "draft")
      .order("updated_at", { ascending: false });

    if (queryError) {
      setError(`Could not load portfolios: ${queryError.message}`);
      return;
    }
    setPortfolios(((data ?? []) as PortfolioRow[]).map(toPortfolio));
  }, []);

  /** The signed-in student's own portfolio, drafts included. */
  const refreshOwn = useCallback(async (userId: string) => {
    const { data, error: queryError } = await supabase
      .from("portfolios")
      .select("*, projects(*)")
      .eq("owner_id", userId)
      .maybeSingle();

    if (queryError) {
      setError(`Could not load your portfolio: ${queryError.message}`);
      return;
    }
    setOwnPortfolio(data ? toPortfolio(data as PortfolioRow) : null);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let active = true;

    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      if (data.session?.user) {
        setAuthUser(data.session.user);
        await refreshOwn(data.session.user.id);
      }
      await refreshPublic();
      if (active) setReady(true);
    })();

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null);
      if (session?.user) {
        void refreshOwn(session.user.id);
      } else {
        setOwnPortfolio(null);
      }
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, [refreshOwn, refreshPublic]);

  const user = useMemo<User | null>(() => {
    if (!authUser) return null;
    return {
      id: authUser.id,
      email: authUser.email ?? "",
      name:
        (authUser.user_metadata?.name as string | undefined) ??
        ownPortfolio?.name ??
        (authUser.email ?? "").split("@")[0],
      portfolioId: ownPortfolio?.id ?? "",
      createdAt: authUser.created_at ?? new Date().toISOString(),
    };
  }, [authUser, ownPortfolio]);

  const signIn = useCallback<ArchiContextValue["signIn"]>(async (email, password) => {
    if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
    const { error: authFailure } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (authFailure) return { error: authError(authFailure.message) };
    return {};
  }, []);

  const signUp = useCallback<ArchiContextValue["signUp"]>(async ({ name, email, password }) => {
    if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
    const { data, error: authFailure } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: { name: name.trim() },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });
    if (authFailure) return { error: authError(authFailure.message) };
    // With email confirmation on Supabase returns no session, so the student
    // has to open the link before the dashboard will let them in.
    return { needsConfirmation: !data.session };
  }, []);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut();
    setOwnPortfolio(null);
  }, []);

  const requestPasswordReset = useCallback<ArchiContextValue["requestPasswordReset"]>(async (email) => {
    if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
    const { error: authFailure } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (authFailure) return { error: authError(authFailure.message) };
    return {};
  }, []);

  const setNewPassword = useCallback<ArchiContextValue["setNewPassword"]>(async (password) => {
    if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
    const { error: authFailure } = await supabase.auth.updateUser({ password });
    if (authFailure) return { error: authError(authFailure.message) };
    return {};
  }, []);

  const resendVerification = useCallback<ArchiContextValue["resendVerification"]>(async () => {
    if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
    if (!authUser?.email) return { error: "Sign in first so we know where to send the link." };
    const { error: authFailure } = await supabase.auth.resend({ type: "signup", email: authUser.email });
    if (authFailure) return { error: authError(authFailure.message) };
    return {};
  }, [authUser]);

  const getPortfolioBySlug = useCallback(
    (slug: string) => portfolios.find((candidate) => candidate.slug === slug),
    [portfolios],
  );

  const updatePortfolio = useCallback<ArchiContextValue["updatePortfolio"]>(
    async (portfolioId, patch) => {
      if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
      const { data, error: writeError } = await supabase
        .from("portfolios")
        .update(toPortfolioPatch(patch))
        .eq("id", portfolioId)
        .select("*, projects(*)")
        .single();

      if (writeError) {
        const message = friendlyError(writeError);
        // These forms only show a toast, so surface the real reason here too.
        setError(message);
        return { error: message };
      }
      setOwnPortfolio(toPortfolio(data as PortfolioRow));
      void refreshPublic();
      return {};
    },
    [refreshPublic],
  );

  const saveProject = useCallback<ArchiContextValue["saveProject"]>(
    async (portfolioId, project) => {
      if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
      const { data, error: writeError } = await supabase
        .from("projects")
        .upsert(toProjectRow(portfolioId, project))
        .select()
        .single();

      if (writeError) return { error: friendlyError(writeError) };

      const saved = toProject(data as ProjectRow);
      setOwnPortfolio((previous) => {
        if (!previous || previous.id !== portfolioId) return previous;
        const exists = previous.projects.some((item) => item.id === saved.id);
        return {
          ...previous,
          projects: exists
            ? previous.projects.map((item) => (item.id === saved.id ? saved : item))
            : [saved, ...previous.projects],
        };
      });
      void refreshPublic();
      return {};
    },
    [refreshPublic],
  );

  const deleteProject = useCallback<ArchiContextValue["deleteProject"]>(
    async (portfolioId, projectId) => {
      if (!isSupabaseConfigured) return { error: CONFIG_ERROR };
      const { error: writeError } = await supabase.from("projects").delete().eq("id", projectId);
      if (writeError) {
        const message = friendlyError(writeError);
        setError(message);
        return { error: message };
      }

      setOwnPortfolio((previous) =>
        previous && previous.id === portfolioId
          ? { ...previous, projects: previous.projects.filter((item) => item.id !== projectId) }
          : previous,
      );
      void refreshPublic();
      return {};
    },
    [refreshPublic],
  );

  const value: ArchiContextValue = {
    ready,
    portfolios,
    user,
    portfolio: ownPortfolio,
    signIn,
    signUp,
    signOut,
    requestPasswordReset,
    setNewPassword,
    resendVerification,
    getPortfolioBySlug,
    updatePortfolio,
    saveProject,
    deleteProject,
    error,
    dismissError,
  };

  return <ArchiContext.Provider value={value}>{children}</ArchiContext.Provider>;
}

export function useArchi() {
  const context = useContext(ArchiContext);
  if (!context) throw new Error("useArchi must be used inside ArchiProvider");
  return context;
}

export function useCurrentPortfolio() {
  const { portfolio } = useArchi();
  return portfolio;
}
