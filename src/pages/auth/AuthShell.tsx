import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  image = "/images/hero-villa.jpg",
  quote = "A portfolio is not a CV with pictures. It is the argument for how you think.",
  attribution = "Archi — editorial note",
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  image?: string;
  quote?: string;
  attribution?: string;
}) {
  return (
    <div className="grid min-h-[calc(100vh-68px)] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-[420px]">
          <p className="eyebrow mb-5">{title}</p>
          <h1 className="text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.03em]">{subtitle}</h1>
          <div className="mt-9">{children}</div>
          {footer ? <div className="mt-8 border-t border-stone pt-6 text-[13px] text-muted">{footer}</div> : null}
          <p className="mt-10 text-[11.5px] leading-relaxed text-muted/80">
            By continuing you agree to Archi’s{" "}
            <Link to="/terms" className="underline underline-offset-4 hover:text-ink">
              terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="underline underline-offset-4 hover:text-ink">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <img src={image} alt="" className="h-full w-full object-cover opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="max-w-md font-editorial text-[26px] leading-[1.35] text-paper/95">“{quote}”</p>
          <p className="mt-5 font-display text-[10.5px] uppercase tracking-wider2 text-paper/50">{attribution}</p>
        </div>
        <div className="absolute left-12 top-12 flex items-center gap-3">
          <span className="h-px w-8 bg-clay" />
          <span className="font-display text-[10.5px] uppercase tracking-wider2 text-paper/60">Archi</span>
        </div>
      </div>
    </div>
  );
}

export function AuthError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div className="mb-5 border-l-2 border-clay bg-clay/8 px-4 py-3 text-[12.5px] leading-relaxed text-clay-deep" role="alert">
      {message}
    </div>
  );
}

export function AuthSuccess({ children }: { children: ReactNode }) {
  return (
    <div className="border border-stone bg-[#F1EFE9] p-6">
      <div className="flex h-10 w-10 items-center justify-center border border-clay/40 text-clay">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12l5 5L20 6" />
        </svg>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
