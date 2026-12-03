import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useArchi } from "@/lib/store";
import { ACADEMIC_LEVELS, PROJECT_CATEGORIES, SOFTWARE_OPTIONS } from "@/lib/types";
import { PortfolioCard } from "@/components/PortfolioCard";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { EmptyState, Skeleton } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

type Sort = "featured" | "newest" | "name";

export default function Explore() {
  const { portfolios } = useArchi();
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState("");
  const [university, setUniversity] = useState("all");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [software, setSoftware] = useState("all");
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const next = params.get("category");
    if (next) setCategory(next);
  }, [params]);

  const universities = useMemo(
    () => Array.from(new Set(portfolios.map((portfolio) => portfolio.university))).sort(),
    [portfolios],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = portfolios
      .filter((portfolio) => portfolio.visibility === "public")
      .filter((portfolio) => {
        if (!term) return true;
        return (
          portfolio.name.toLowerCase().includes(term) ||
          portfolio.university.toLowerCase().includes(term) ||
          portfolio.title.toLowerCase().includes(term) ||
          portfolio.skills.some((skill) => skill.toLowerCase().includes(term))
        );
      })
      .filter((portfolio) => (university === "all" ? true : portfolio.university === university))
      .filter((portfolio) => (category === "all" ? true : portfolio.specializations.includes(category as never)))
      .filter((portfolio) => (software === "all" ? true : portfolio.software.includes(software)))
      .filter((portfolio) => (level === "all" ? true : portfolio.level === level));

    if (sort === "newest") {
      result.sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result.sort((a, b) => Number(b.featured) - Number(a.featured) || +new Date(b.updatedAt) - +new Date(a.updatedAt));
    }
    return result;
  }, [portfolios, query, university, category, software, level, sort]);

  useEffect(() => {
    setLoading(true);
    setVisible(PAGE_SIZE);
    const timer = window.setTimeout(() => setLoading(false), 420);
    return () => window.clearTimeout(timer);
  }, [query, university, category, software, level, sort]);

  const activeFilters = [
    university !== "all" ? { key: "university", label: university, reset: () => setUniversity("all") } : null,
    category !== "all" ? { key: "category", label: category, reset: () => setCategory("all") } : null,
    software !== "all" ? { key: "software", label: software, reset: () => setSoftware("all") } : null,
    level !== "all" ? { key: "level", label: level, reset: () => setLevel("all") } : null,
  ].filter(Boolean) as { key: string; label: string; reset: () => void }[];

  function clearAll() {
    setUniversity("all");
    setCategory("all");
    setSoftware("all");
    setLevel("all");
    setQuery("");
    setParams({});
  }

  function updateCategory(value: string) {
    setCategory(value);
    if (value === "all") {
      params.delete("category");
      setParams(params, { replace: true });
    } else {
      setParams({ category: value }, { replace: true });
    }
  }

  const shown = filtered.slice(0, visible);

  return (
    <div>
      <section className="border-b border-stone">
        <div className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-clay" />
                <span className="eyebrow">Explore portfolios</span>
              </div>
              <h1 className="text-display-lg font-medium">
                Architectural work,
                <br />
                <span className="font-editorial font-normal italic text-clay">by the people</span>
                <br />
                who made it.
              </h1>
              <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-muted">
                Browse published portfolios from architecture students and graduates. Filter by discipline, software or
                academic level.
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-4xl font-medium tabular-nums">{String(filtered.length).padStart(2, "0")}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">Portfolios found</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, university or skill…"
                className="h-[52px] pl-11"
                aria-label="Search portfolios"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
            <div className="flex gap-3">
              <Select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="h-[52px] w-full sm:w-48" aria-label="Sort portfolios">
                <option value="featured">Featured first</option>
                <option value="newest">Newest first</option>
                <option value="name">Name A–Z</option>
              </Select>
              <Button
                variant="outline"
                className="h-[52px] gap-2 lg:hidden"
                onClick={() => setFiltersOpen((value) => !value)}
                aria-expanded={filtersOpen}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          {/* Filters */}
          <aside className={cn("min-w-0 lg:block", filtersOpen ? "block" : "hidden")}>
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <p className="eyebrow">Filter</p>
                <button type="button" onClick={clearAll} className="text-[11px] text-muted underline underline-offset-4 hover:text-ink">
                  Reset
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="mb-2 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-ink/70">Discipline</p>
                  <div className="space-y-1.5">
                    {["all", ...PROJECT_CATEGORIES].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => updateCategory(item)}
                        className={cn(
                          "block w-full text-left text-[13px] transition-colors",
                          category === item ? "font-medium text-clay-deep" : "text-ink/65 hover:text-ink",
                        )}
                      >
                        {item === "all" ? "All disciplines" : item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-ink/70">University</p>
                  <Select value={university} onChange={(event) => setUniversity(event.target.value)} className="h-11 text-[13px]">
                    <option value="all">All universities</option>
                    {universities.map((item) => (
                      <option key={item} value={item}>
                        {item.split(",")[0]}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <p className="mb-2 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-ink/70">Software</p>
                  <Select value={software} onChange={(event) => setSoftware(event.target.value)} className="h-11 text-[13px]">
                    <option value="all">Any software</option>
                    {SOFTWARE_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <p className="mb-2 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-ink/70">Academic level</p>
                  <Select value={level} onChange={(event) => setLevel(event.target.value)} className="h-11 text-[13px]">
                    <option value="all">Any level</option>
                    {ACADEMIC_LEVELS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="mt-8 border border-stone bg-surface p-5">
                <p className="font-display text-[13px] font-medium">Hiring for a studio?</p>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  Shortlist portfolios and contact students directly. No account needed to browse.
                </p>
                <a
                  href="/for-studios"
                  className="mt-4 inline-flex font-display text-[12px] font-medium underline underline-offset-4 hover:text-clay-deep"
                >
                  For studios
                </a>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="min-w-0">
            {activeFilters.length > 0 || query ? (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {activeFilters.map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={filter.reset}
                    className="inline-flex items-center gap-1.5 bg-stone/60 px-2.5 py-1.5 text-[11.5px] text-ink/80 transition-colors hover:bg-stone"
                  >
                    {filter.label}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button type="button" onClick={clearAll} className="ml-1 text-[11.5px] text-muted underline underline-offset-4 hover:text-ink">
                  Clear all
                </button>
              </div>
            ) : null}

            {loading ? (
              <div className="columns-1 gap-6 sm:columns-2 xl:columns-3 [&>*]:mb-10">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <div key={index} className="break-inside-avoid">
                    <Skeleton className={index % 2 ? "aspect-[4/5]" : "aspect-[4/3]"} />
                    <Skeleton className="mt-4 h-4 w-2/3" />
                    <Skeleton className="mt-2 h-3 w-1/2" />
                    <Skeleton className="mt-2 h-3 w-1/3" />
                  </div>
                ))}
              </div>
            ) : shown.length === 0 ? (
              <EmptyState
                title="No portfolios match those filters"
                description="Try a different discipline, clear the software filter, or search for a university instead."
                icon={<Search className="h-7 w-7" />}
                action={<Button onClick={clearAll}>Clear filters</Button>}
              />
            ) : (
              <>
                <div className="columns-1 gap-6 sm:columns-2 xl:columns-3 [&>*]:mb-10">
                  {shown.map((portfolio, index) => (
                    <div key={portfolio.id} className="break-inside-avoid">
                      <PortfolioCard
                        portfolio={portfolio}
                        size={index % 3 === 0 ? "grid" : index % 3 === 1 ? "wide" : "compact"}
                        index={index}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col items-center gap-4">
                  <p className="text-[12px] text-muted">
                    Showing {shown.length} of {filtered.length} portfolios
                  </p>
                  {visible < filtered.length ? (
                    <Button variant="outline" onClick={() => setVisible((value) => value + PAGE_SIZE)}>
                      Load more portfolios
                    </Button>
                  ) : null}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
