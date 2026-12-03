import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useArchi } from "@/lib/store";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/primitives";
import { PortfolioRenderer } from "@/portfolio/PortfolioRenderer";
import { normalizeConfig } from "@/portfolio/config";

export default function PortfolioPage() {
  const { slug } = useParams<{ slug: string }>();
  const { getPortfolioBySlug, portfolios } = useArchi();

  const portfolio = slug ? getPortfolioBySlug(slug) : undefined;

  const related = useMemo(
    () =>
      portfolios
        .filter(
          (item) =>
            item.id !== portfolio?.id &&
            item.visibility === "public" &&
            item.specializations.some((specialization) => portfolio?.specializations.includes(specialization)),
        )
        .slice(0, 3),
    [portfolios, portfolio],
  );

  if (!portfolio || portfolio.visibility === "draft") {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-display-md font-medium">This portfolio isn&apos;t available.</h1>
        <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
          The portfolio may still be a draft, or the link may be out of date. You can browse published work instead.
        </p>
        <div className="mt-8 flex gap-3">
          <ButtonLink to="/explore">Explore portfolios</ButtonLink>
          <ButtonLink to="/" variant="outline">
            Back home
          </ButtonLink>
        </div>
      </div>
    );
  }

  // Only the published Studio configuration is ever rendered here; drafts stay
  // private to the signed-in owner inside /studio.
  const config = normalizeConfig(portfolio.config);

  return (
    <div>
      <PortfolioRenderer portfolio={portfolio} config={config} />

      {related.length > 0 ? (
        <section className="shell mt-24 border-t border-stone pt-14">
          <SectionHeading eyebrow="More like this" title="Other portfolios in these disciplines" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} to={`/portfolio/${item.slug}`} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-stone/60">
                  <img
                    src={item.cover}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-architectural group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-[14px] font-medium">{item.name}</p>
                    <p className="text-[12px] text-muted">{item.specializations[0]}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
