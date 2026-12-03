import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ink" | "dark" | "outline" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-medium tracking-[0.02em] transition-all duration-300 ease-architectural disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // Clay is the platform's action colour: warm, architectural, and never the
  // near-white slab that made every page read like a generic dashboard.
  primary: "bg-clay text-paper hover:bg-clay-deep",
  // Inverted fill, for use on the pale editorial panels.
  ink: "bg-ink text-paper hover:bg-ink-soft",
  // Charcoal fill, for the pale panels where an ink fill would disappear.
  dark: "bg-paper text-ink hover:bg-stone",
  outline: "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
  ghost: "bg-transparent text-ink hover:bg-stone/50",
  quiet: "bg-stone/40 text-ink hover:bg-stone/70",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[12px]",
  md: "h-11 px-6 text-[13px]",
  lg: "h-[52px] px-8 text-[13px]",
  icon: "h-10 w-10 p-0",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} className={cn(base, variants[variant], sizes[size], className)} {...props} />;
});

export function ButtonLink({
  to,
  href,
  className,
  variant = "primary",
  size = "md",
  children,
  ...rest
}: {
  to?: string;
  href?: string;
  className?: string;
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
