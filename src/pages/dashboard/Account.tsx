import { useState } from "react";
import { Copy, ExternalLink, Globe, Lock, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { useArchi } from "@/lib/store";
import { PORTFOLIO_THEMES, type PortfolioTheme, type Visibility } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { cn, slugify } from "@/lib/utils";

const visibilityOptions: { value: Visibility; label: string; description: string; icon: typeof Globe }[] = [
  {
    value: "public",
    label: "Public",
    description: "Listed in Explore and discoverable by search engines.",
    icon: Globe,
  },
  {
    value: "unlisted",
    label: "Unlisted",
    description: "Anyone with the link can view it, but it stays out of Explore.",
    icon: EyeOff,
  },
  {
    value: "draft",
    label: "Draft",
    description: "Only you can see it. The public URL shows a 404.",
    icon: Lock,
  },
];

export default function Account() {
  const { portfolio, portfolios, updatePortfolio } = useArchi();
  const { toast } = useToast();

  const [email, setEmail] = useState(portfolio?.contact.email ?? "");
  const [phone, setPhone] = useState(portfolio?.contact.phone ?? "");
  const [location, setLocation] = useState(portfolio?.contact.location ?? portfolio?.location ?? "");
  const [linkedin, setLinkedin] = useState(portfolio?.contact.linkedin ?? "");
  const [behance, setBehance] = useState(portfolio?.contact.behance ?? "");
  const [website, setWebsite] = useState(portfolio?.contact.website ?? "");
  const [slug, setSlug] = useState(portfolio?.slug ?? "");
  const [visibility, setVisibility] = useState<Visibility>(portfolio?.visibility ?? "draft");
  const [theme, setTheme] = useState<PortfolioTheme>(portfolio?.theme ?? "studio");

  if (!portfolio) return null;

  const publicUrl = `${window.location.origin}/portfolio/${portfolio.slug}`;

  function save() {
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast("Enter a valid contact email");
      return;
    }
    const nextSlug = slugify(slug);
    if (nextSlug.length < 3) {
      toast("Portfolio URL needs at least 3 characters");
      return;
    }
    if (nextSlug !== portfolio!.slug && portfolios.some((item) => item.slug === nextSlug && item.id !== portfolio!.id)) {
      toast("That portfolio URL is already taken");
      return;
    }
    updatePortfolio(portfolio!.id, {
      contact: {
        email: email.trim(),
        phone: phone.trim() || undefined,
        location: location.trim() || undefined,
        linkedin: linkedin.trim() || undefined,
        behance: behance.trim() || undefined,
        website: website.trim() || undefined,
      },
      slug: nextSlug,
      visibility,
      theme,
    });
    setSlug(nextSlug);
    toast("Contact details, theme and visibility saved");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(publicUrl);
      toast("Portfolio URL copied");
    } catch {
      toast("Copy failed — select the URL manually");
    }
  }

  return (
    <div className="pb-16">
      <p className="eyebrow">Settings</p>
      <h1 className="mt-2 text-display-md font-medium">Contact &amp; visibility</h1>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
        Decide what recruiters can see, and how they reach you. Your email is only shown on your portfolio if you enter it
        here.
      </p>

      <section className="mt-10">
        <h2 className="border-b border-ink/15 pb-3 font-display text-[15px] font-medium">Contact details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="phone" hint="Optional">
              Phone
            </Label>
            <Input id="phone" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+251 …" />
          </div>
          <div>
            <Label htmlFor="location" hint="Optional">
              Location
            </Label>
            <Input id="location" value={location} onChange={(event) => setLocation(event.target.value)} />
          </div>
          <div>
            <Label htmlFor="linkedin" hint="Optional">
              LinkedIn URL
            </Label>
            <Input id="linkedin" value={linkedin} onChange={(event) => setLinkedin(event.target.value)} placeholder="https://" />
          </div>
          <div>
            <Label htmlFor="behance" hint="Optional">
              Behance URL
            </Label>
            <Input id="behance" value={behance} onChange={(event) => setBehance(event.target.value)} placeholder="https://" />
          </div>
          <div>
            <Label htmlFor="website" hint="Optional">
              Website
            </Label>
            <Input id="website" value={website} onChange={(event) => setWebsite(event.target.value)} placeholder="https://" />
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="border-b border-ink/15 pb-3 font-display text-[15px] font-medium">Public URL</h2>
        <div className="mt-5">
          <Label htmlFor="slug" hint="Lowercase letters, numbers and dashes">
            Portfolio address
          </Label>
          <div className="flex items-stretch">
            <span className="flex items-center border border-r-0 border-ink/15 bg-stone/30 px-3 font-mono text-[12px] text-muted">
              {window.location.host}/portfolio/
            </span>
            <Input id="slug" value={slug} onChange={(event) => setSlug(event.target.value)} className="font-mono" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button size="sm" variant="outline" onClick={copy} className="gap-1.5">
              <Copy className="h-3.5 w-3.5" />
              Copy current link
            </Button>
            <Link
              to={`/portfolio/${portfolio.slug}`}
              className="inline-flex items-center gap-1.5 font-display text-[12px] text-muted hover:text-ink"
            >
              Open
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="border-b border-ink/15 pb-3 font-display text-[15px] font-medium">Visibility</h2>
        <div className="mt-5 space-y-2">
          {visibilityOptions.map((option) => {
            const Icon = option.icon;
            const active = visibility === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setVisibility(option.value)}
                className={cn(
                  "flex w-full items-start gap-3 border p-4 text-left transition-colors",
                  active ? "border-ink bg-[#F1EFE9]" : "border-stone hover:border-ink/30",
                )}
                aria-pressed={active}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border",
                    active ? "border-ink bg-ink text-paper" : "border-ink/15 text-muted",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-display text-[13.5px] font-medium">{option.label}</span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">{option.description}</span>
                </span>
                <span
                  className={cn(
                    "ml-auto mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                    active ? "border-clay" : "border-stone",
                  )}
                >
                  {active ? <span className="h-2 w-2 rounded-full bg-clay" /> : null}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[11.5px] text-muted">
          Your portfolio also needs at least one published project to look complete to visitors.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="border-b border-ink/15 pb-3 font-display text-[15px] font-medium">Portfolio theme</h2>
        <p className="mt-3 max-w-xl text-[12px] leading-relaxed text-muted">
          How your public page looks to visitors. Each theme is a background wash and one accent, drawn by the browser —
          it adds nothing to your storage or bandwidth, so pick whichever suits the work.
        </p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_THEMES.map((option) => {
            const active = theme === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setTheme(option.key)}
                aria-pressed={active}
                className={cn(
                  "border p-3 text-left transition-colors",
                  active ? "border-ink" : "border-stone hover:border-ink/30",
                )}
              >
                <span
                  className="flex h-12 w-full items-end border border-ink/10 p-2"
                  style={{ backgroundColor: option.paper }}
                  aria-hidden="true"
                >
                  <span className="h-2 w-10" style={{ backgroundColor: option.accent }} />
                </span>
                <span className="mt-2 flex items-start justify-between gap-2">
                  <span>
                    <span className="block font-display text-[13px] font-medium">{option.label}</span>
                    <span className="mt-0.5 block text-[11.5px] leading-snug text-muted">{option.description}</span>
                  </span>
                  <span
                    className={cn(
                      "mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                      active ? "border-clay" : "border-stone",
                    )}
                  >
                    {active ? <span className="h-2 w-2 rounded-full bg-clay" /> : null}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[11.5px] text-muted">
          Save changes below to apply it — then open your portfolio to see it live.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-6">
        <p className="text-[11.5px] text-muted">Signed in as {portfolio.contact.email || "no email set"}.</p>
        <Button onClick={save}>Save changes</Button>
      </div>
    </div>
  );
}
