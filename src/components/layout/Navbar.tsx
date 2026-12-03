import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useArchi } from "@/lib/store";
import { ButtonLink } from "@/components/ui/button";

const links = [
  { to: "/explore", label: "Explore" },
  { to: "/for-studios", label: "For studios" },
  { to: "/about", label: "About" },
];

function AccountChip({ name, initials }: { name: string; initials: string }) {
  return (
    <Link
      to="/dashboard"
      title={`Signed in as ${name}`}
      aria-label={`Signed in as ${name} — open your dashboard`}
      className="flex h-7 w-7 shrink-0 items-center justify-center border border-ink/25 bg-paper font-display text-[10.5px] font-medium uppercase tracking-[0.04em] text-ink transition-colors duration-300 hover:border-clay hover:text-clay"
    >
      {initials || "A"}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, portfolio } = useArchi();
  const location = useLocation();
  const navigate = useNavigate();

  const accountName = user?.name || portfolio?.name || user?.email?.split("@")[0] || "";
  const initials = accountName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500 ease-architectural",
          scrolled ? "border-b border-stone/80 bg-paper/95 backdrop-blur-md" : "border-b border-transparent bg-paper",
        )}
      >
        <div className="h-[2px] w-full bg-clay/80" aria-hidden />
        <div className="shell flex h-[68px] items-center justify-between gap-6">
          <Link to="/" className="group flex items-center gap-4" aria-label="Archi home">
            <span className="flex items-baseline gap-2">
              <span className="font-display text-[22px] font-semibold tracking-tightest">ARCHI</span>
              <span className="hidden h-1.5 w-1.5 bg-clay transition-transform duration-500 group-hover:rotate-45 sm:block" />
            </span>
            <span className="hidden h-6 w-px bg-stone lg:block" aria-hidden />
            <span className="hidden font-display text-[9.5px] uppercase leading-[1.6] tracking-[0.18em] text-muted lg:block">
              Architecture
              <br />
              Ethiopia
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className="group relative py-2">
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "font-display text-[13px] tracking-[0.01em] transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink/65 group-hover:text-ink",
                      )}
                    >
                      {link.label}
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-0.5 left-0 right-0 h-px bg-clay"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                {portfolio?.slug ? (
                  <Link
                    to={`/portfolio/${portfolio.slug}`}
                    className="font-display text-[12.5px] text-ink/70 transition-colors hover:text-ink"
                  >
                    My portfolio
                  </Link>
                ) : null}
                <AccountChip name={accountName} initials={initials} />
                <ButtonLink to="/dashboard" size="sm" variant="primary" className="gap-1.5">
                  Dashboard
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </ButtonLink>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="font-display text-[12.5px] text-ink/70 transition-colors hover:text-ink"
                >
                  Sign in
                </button>
                <ButtonLink to="/signup" size="sm" variant="primary">
                  Create portfolio
                </ButtonLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 md:hidden">
            {user ? <AccountChip name={accountName} initials={initials} /> : null}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[70px] z-40 flex flex-col bg-paper md:hidden"
          >
            <nav className="shell flex flex-1 flex-col justify-between py-10" aria-label="Mobile">
              <div className="flex flex-col">
                {[...links, { to: "/explore", label: "Explore portfolios" }].map((link, index) => (
                  <motion.div
                    key={`${link.to}-${index}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-stone/70 py-5"
                  >
                    <Link to={link.to} className="flex items-baseline justify-between">
                      <span className="font-display text-3xl font-medium tracking-tight">{link.label}</span>
                      <span className="font-display text-[11px] text-muted">0{index + 1}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3">
                {user ? (
                  <ButtonLink to="/dashboard" size="lg" variant="primary">
                    Go to dashboard
                  </ButtonLink>
                ) : (
                  <>
                    <ButtonLink to="/signup" size="lg" variant="primary">
                      Create your portfolio
                    </ButtonLink>
                    <ButtonLink to="/login" size="lg" variant="outline">
                      Sign in
                    </ButtonLink>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
