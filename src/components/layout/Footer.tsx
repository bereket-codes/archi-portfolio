import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES } from "@/lib/types";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "About Archi", to: "/about" },
      { label: "Explore portfolios", to: "/explore" },
      { label: "For students", to: "/signup" },
      { label: "For studios", to: "/for-studios" },
    ],
  },
  {
    title: "Disciplines",
    links: PROJECT_CATEGORIES.slice(0, 4).map((category) => ({
      label: category,
      to: `/explore?category=${encodeURIComponent(category)}`,
    })),
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone bg-surface">
      <div className="shell py-16">
        <p
          aria-hidden
          className="select-none border-b border-stone/70 pb-8 font-display text-[clamp(3.25rem,11vw,8.5rem)] font-semibold leading-[0.85] tracking-tightest text-ink/[0.07]"
        >
          ARCHI
        </p>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-display text-[26px] font-semibold tracking-tightest">
              ARCHI
            </Link>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted">
              A visual talent platform for architecture students and graduates. Built around the work itself.
            </p>
            <p className="mt-6 font-editorial text-[15px] italic text-ink/70">
              “Don’t just tell people what you can do. Show them.”
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow mb-5">{column.title}</p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="link-underline font-display text-[13.5px] text-ink/70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3 font-display text-[13.5px] text-ink/70">
              <li>
                <a href="mailto:hello@archi.et" className="link-underline hover:text-ink">
                  hello@archi.et
                </a>
              </li>
              <li>Addis Ababa, Ethiopia</li>
            </ul>
            <div className="mt-6 flex gap-4 font-display text-[12px] text-muted">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-ink">
                Instagram
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-ink">
                LinkedIn
              </a>
              <a href="https://behance.net" target="_blank" rel="noreferrer" className="hover:text-ink">
                Behance
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-stone/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted">© {new Date().getFullYear()} Archi. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[12px] text-muted">
            <Link to="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-ink">
              Terms
            </Link>
            <a href="mailto:hello@archi.et" className="inline-flex items-center gap-1 hover:text-ink">
              Get in touch
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
