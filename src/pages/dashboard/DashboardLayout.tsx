import { useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Copy, ExternalLink, GraduationCap, LayoutDashboard, Layers, LogOut, Palette, Settings, User } from "lucide-react";
import { useArchi } from "@/lib/store";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";
import { SaveErrorBanner } from "@/components/StorageNotice";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/projects", label: "Projects", icon: Layers, end: false },
  { to: "/dashboard/profile", label: "Profile", icon: User, end: false },
  { to: "/dashboard/education", label: "Education & experience", icon: GraduationCap, end: false },
  { to: "/studio", label: "Portfolio Studio", icon: Palette, end: false },
  { to: "/dashboard/account", label: "Contact & visibility", icon: Settings, end: false },
];

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, ready } = useArchi();
  const location = useLocation();
  // Wait for the restored session before deciding. Without this, opening or
  // reloading /dashboard bounces a signed-in student back to the login form.
  if (!ready) {
    return <div className="shell py-24 text-center text-[13px] text-muted">Loading your studio…</div>;
  }
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <>{children}</>;
}

export default function DashboardLayout() {
  const { user, portfolio, signOut } = useArchi();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Leaving the studio lands on the homepage, not the login form: signing out
  // is not the same request as signing in again.
  function handleSignOut() {
    navigate("/", { replace: true });
    void signOut();
  }

  if (!portfolio) {
    return (
      <div className="shell py-24 text-center">
        <p className="text-muted">No portfolio is linked to this account.</p>
      </div>
    );
  }

  const publicUrl = `${window.location.origin}/portfolio/${portfolio.slug}`;

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      toast("Portfolio URL copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Copy failed — select the URL manually");
    }
  }

  return (
    <div className="border-t border-stone">
      <div className="shell py-8 lg:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-12">
          {/* SIDEBAR */}
          <aside className="lg:w-[236px] lg:shrink-0">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow">Student studio</p>
              <p className="mt-2 font-display text-[17px] font-medium leading-snug">{user?.name}</p>
              <p className="mt-1 truncate text-[12px] text-muted">{user?.email}</p>

              <div className="mt-4 flex items-center gap-2">
                <Badge tone={portfolio.visibility === "public" ? "clay" : "stone"}>
                  {portfolio.visibility === "public"
                    ? "Public"
                    : portfolio.visibility === "unlisted"
                      ? "Unlisted"
                      : "Draft"}
                </Badge>
                <button
                  type="button"
                  onClick={copyUrl}
                  className="inline-flex items-center gap-1 text-[11.5px] text-muted hover:text-ink"
                >
                  <Copy className="h-3 w-3" />
                  {copied ? "Copied" : "Copy URL"}
                </button>
              </div>

              <nav
                className="mt-7 flex gap-1 overflow-x-auto border-t border-stone/70 pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t-0 lg:pb-0"
                aria-label="Dashboard"
              >
                {navItems.map((item, position) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(
                          "flex shrink-0 items-center gap-2.5 whitespace-nowrap border-b border-stone/60 px-3 py-3 font-display text-[12.5px] transition-colors duration-200 lg:px-0",
                          isActive ? "text-ink" : "text-ink/60 hover:text-ink",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={cn(
                              "text-[10px] tabular-nums tracking-[0.06em]",
                              isActive ? "text-clay" : "text-muted/60",
                            )}
                          >
                            {String(position + 1).padStart(2, "0")}
                          </span>
                          <Icon className="h-3.5 w-3.5" />
                          {item.label}
                          {isActive ? <span className="ml-auto hidden h-1.5 w-1.5 bg-clay lg:block" aria-hidden /> : null}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-8 hidden space-y-2 border-t border-stone pt-5 lg:block">
                <Link
                  to={`/portfolio/${portfolio.slug}`}
                  className="flex items-center gap-2 text-[12.5px] text-ink/70 hover:text-ink"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Preview public portfolio
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-2 text-[12.5px] text-ink/70 hover:text-clay-deep"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            </div>
          </aside>

          {/* CONTENT */}
          <div className="min-w-0 flex-1">
            <SaveErrorBanner />
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-5">
              <p className="font-display text-[11px] uppercase tracking-wider2 text-muted">Dashboard</p>
              <div className="flex items-center gap-4">
                <Link
                  to={`/portfolio/${portfolio.slug}`}
                  className="inline-flex items-center gap-1.5 font-display text-[12px] text-ink/70 hover:text-ink"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View portfolio
                </Link>
                <button type="button" onClick={handleSignOut} className="font-display text-[12px] text-muted hover:text-clay-deep">
                  Sign out
                </button>
              </div>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
