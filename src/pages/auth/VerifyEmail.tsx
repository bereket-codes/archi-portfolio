import { Link, useLocation } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { AuthShell } from "./AuthShell";
import { useArchi } from "@/lib/store";

export default function VerifyEmail() {
  const location = useLocation();
  const { user, resendVerification } = useArchi();
  const { toast } = useToast();
  const email = (location.state as { email?: string } | null)?.email ?? user?.email ?? "your email address";

  async function resend() {
    const result = await resendVerification();
    toast(result.error ?? "Verification email sent");
  }

  return (
    <AuthShell
      title="One last step"
      subtitle="Confirm your email to publish your portfolio."
      image="/images/model.jpg"
      quote="The model is finished when you stop noticing it."
      attribution="Archi — studio notes"
    >
      <div className="border border-stone bg-[#F1EFE9] p-6">
        <div className="flex h-11 w-11 items-center justify-center border border-ink/15 bg-paper text-clay">
          <MailCheck className="h-5 w-5" />
        </div>
        <p className="mt-4 font-display text-[15px] font-medium">Verify {email}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          We sent a verification link to that address. Click it to activate publishing, or continue now and verify later
          from your dashboard.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <ButtonLink to="/dashboard" size="md">
            Continue to dashboard
          </ButtonLink>
          <Button variant="outline" onClick={resend}>
            Resend email
          </Button>
        </div>
      </div>
      <p className="mt-6 text-[12px] leading-relaxed text-muted">
        Wrong address?{" "}
        <Link to="/signup" className="underline underline-offset-4 hover:text-ink">
          Start again
        </Link>
      </p>
    </AuthShell>
  );
}
