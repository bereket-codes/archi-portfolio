import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { useArchi } from "@/lib/store";

/**
 * Surfaces anything the database refused — a save that did not reach Supabase,
 * a rate limit, an expired session — instead of letting a form look saved.
 */
export function SaveErrorBanner() {
  const { error, dismissError } = useArchi();

  if (!error) return null;

  return (
    <div role="alert" className="mb-6 border border-clay/40 bg-clay/10 p-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep" />
        <div className="min-w-0">
          <p className="font-display text-[12.5px] font-medium">Your last change could not be saved</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">{error}</p>
          <div className="mt-3 flex items-center gap-4">
            <Link
              to="/dashboard/projects"
              className="font-display text-[12px] font-medium underline underline-offset-4 hover:text-clay-deep"
            >
              Review projects
            </Link>
            <button type="button" onClick={dismissError} className="text-[12px] text-muted hover:text-ink">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
