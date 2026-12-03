import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-12 w-full border border-ink/15 bg-paper px-4 font-sans text-[14px] text-ink placeholder:text-muted/70 transition-colors duration-200 hover:border-ink/30 focus:border-ink focus:outline-none disabled:opacity-60",
          className,
        )}
        {...props}
      />
    );
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full resize-y border border-ink/15 bg-paper px-4 py-3 font-sans text-[14px] leading-relaxed text-ink placeholder:text-muted/70 transition-colors duration-200 hover:border-ink/30 focus:border-ink focus:outline-none",
          className,
        )}
        {...props}
      />
    );
  },
);

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={cn(
          "h-12 w-full appearance-none border border-ink/15 bg-paper bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23A09B90%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 font-sans text-[14px] text-ink transition-colors duration-200 hover:border-ink/30 focus:border-ink focus:outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    );
  },
);

export function Label({
  children,
  htmlFor,
  hint,
  className,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-2 flex items-baseline justify-between gap-3", className)}>
      <label htmlFor={htmlFor} className="font-display text-[11px] font-medium uppercase tracking-wider2 text-muted">
        {children}
      </label>
      {hint ? <span className="text-[11px] text-muted/80">{hint}</span> : null}
    </div>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[12px] text-clay-deep">{message}</p>;
}

export const fieldClasses = "h-12 w-full border border-ink/15 bg-paper px-4 text-[14px]";
