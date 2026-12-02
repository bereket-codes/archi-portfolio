import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[65vh] flex-col justify-center py-20">
      <div className="max-w-2xl">
        <p className="font-editorial text-[13px] tracking-[0.2em] text-clay">ERROR 404</p>
        <h1 className="mt-5 text-display-xl font-medium">
          This room
          <br />
          doesn’t exist.
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
          The page you were looking for has been moved, unpublished, or never drawn in the first place.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/">Back to the homepage</ButtonLink>
          <ButtonLink to="/explore" variant="outline">
            Explore portfolios
          </ButtonLink>
        </div>
        <p className="mt-10 text-[12px] text-muted">
          Looking for your own portfolio?{" "}
          <Link to="/login" className="underline underline-offset-4 hover:text-ink">
            Sign in
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
