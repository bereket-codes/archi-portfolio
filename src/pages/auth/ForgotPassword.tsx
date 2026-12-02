import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail } from "lucide-react";
import { useArchi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { AuthError, AuthShell, AuthSuccess } from "./AuthShell";

const schema = z.object({
  email: z.string().min(1, "Enter your email address.").email("That doesn’t look like a valid email address."),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPassword() {
  const { requestPasswordReset } = useArchi();
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<string>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setError(undefined);
    const result = await requestPasswordReset(values.email);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSent(values.email);
  }

  return (
    <AuthShell
      title="Reset password"
      subtitle={sent ? "Check your inbox." : "It happens. Let’s get you back in."}
      image="/images/drawings.jpg"
      quote="Every project starts with a pencil and a mistake worth keeping."
      attribution="Archi — studio notes"
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="font-medium text-ink underline underline-offset-4">
            Back to sign in
          </Link>
        </>
      }
    >
      {sent ? (
        <AuthSuccess>
          <p className="font-display text-[15px] font-medium">Reset link sent</p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            If an account exists for <span className="text-ink">{sent}</span>, you will receive an email with a link to reset
            your password. The link expires in 30 minutes.
          </p>
          <p className="mt-4 text-[12px] leading-relaxed text-muted">
            The link opens this site and lets you choose a new password.
          </p>
        </AuthSuccess>
      ) : (
        <>
          <AuthError message={error} />
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input id="email" type="email" placeholder="you@university.edu.et" className="pl-11" {...register("email")} />
              </div>
              <FieldError message={errors.email?.message} />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              Send reset link
            </Button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
