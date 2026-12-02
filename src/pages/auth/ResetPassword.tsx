import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useArchi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { AuthError, AuthShell, AuthSuccess } from "./AuthShell";

const schema = z
  .object({
    password: z.string().min(8, "Use at least 8 characters.").regex(/[0-9]/, "Include at least one number."),
    confirm: z.string(),
  })
  .refine((values) => values.password === values.confirm, {
    path: ["confirm"],
    message: "Passwords do not match.",
  });

type FormValues = z.infer<typeof schema>;

export default function ResetPassword() {
  const { user, setNewPassword } = useArchi();
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setError(undefined);
    const result = await setNewPassword(values.password);
    if (result.error) {
      setError(result.error);
      return;
    }
    setDone(true);
  }

  return (
    <AuthShell
      title="New password"
      subtitle={done ? "You’re all set." : "Choose a new password for your account."}
      image="/images/interior.jpg"
      quote="Good architecture is mostly editing."
      attribution="Archi — editorial note"
      footer={
        <>
          Need a new link?{" "}
          <Link to="/forgot-password" className="font-medium text-ink underline underline-offset-4">
            Request another
          </Link>
        </>
      }
    >
      {done ? (
        <AuthSuccess>
          <p className="font-display text-[15px] font-medium">Password updated</p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Your password has been changed. You can now sign in with the new one.
          </p>
          <Link to="/login" className="mt-5 inline-flex">
            <Button size="md">Go to sign in</Button>
          </Link>
        </AuthSuccess>
      ) : !user ? (
        <div className="border border-stone bg-[#F1EFE9] p-6">
          <p className="font-display text-[15px] font-medium">This page needs a valid reset link</p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Open the link we emailed you, which signs you in for one password change. Links expire after an hour.
          </p>
          <Link to="/forgot-password" className="mt-4 inline-flex">
            <Button size="md" variant="outline">
              Send a new link
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <AuthError message={error} />
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <Label htmlFor="password">New password</Label>
              <Input id="password" type="password" placeholder="At least 8 characters" {...register("password")} />
              <FieldError message={errors.password?.message} />
            </div>
            <div>
              <Label htmlFor="confirm">Confirm new password</Label>
              <Input id="confirm" type="password" placeholder="Repeat your password" {...register("confirm")} />
              <FieldError message={errors.confirm?.message} />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Updating…" : "Update password"}
            </Button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
