import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { useArchi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AuthError, AuthShell } from "./AuthShell";

const schema = z
  .object({
    name: z.string().min(2, "Enter your full name."),
    email: z.string().min(1, "Enter your email address.").email("That doesn’t look like a valid email address."),
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .regex(/[a-zA-Z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirm: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: "Please accept the terms to continue." }) }),
  })
  .refine((values) => values.password === values.confirm, {
    path: ["confirm"],
    message: "Passwords do not match.",
  });

type FormValues = z.infer<typeof schema>;

export default function Signup() {
  const { signUp } = useArchi();
  const navigate = useNavigate();
  const [error, setError] = useState<string>();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirm: "", terms: undefined as unknown as true },
  });

  const password = watch("password") ?? "";
  const strength = [
    { label: "8+ characters", met: password.length >= 8 },
    { label: "A letter", met: /[a-zA-Z]/.test(password) },
    { label: "A number", met: /[0-9]/.test(password) },
  ];

  async function onSubmit(values: FormValues) {
    setError(undefined);
    const result = await signUp({ name: values.name, email: values.email, password: values.password });
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.needsConfirmation) {
      navigate("/verify-email", { state: { email: values.email } });
      return;
    }
    navigate("/dashboard", { replace: true });
  }

  return (
    <AuthShell
      title="Create your portfolio"
      subtitle="Your work deserves a proper home."
      image="/images/residence.jpg"
      quote="Six months of studio, four drawings, one page that actually shows it."
      attribution="Archi — student portfolios"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-ink underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <AuthError message={error} />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Selam Bekele" autoComplete="name" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" placeholder="you@university.edu.et" autoComplete="email" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            {...register("password")}
          />
          <FieldError message={errors.password?.message} />
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {strength.map((rule) => (
              <span
                key={rule.label}
                className={cn(
                  "inline-flex items-center gap-1.5 text-[11.5px]",
                  rule.met ? "text-ink/70" : "text-muted/70",
                )}
              >
                <Check className={cn("h-3 w-3", rule.met ? "text-clay" : "text-stone")} />
                {rule.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <Label htmlFor="confirm">Confirm password</Label>
          <Input id="confirm" type="password" placeholder="Repeat your password" autoComplete="new-password" {...register("confirm")} />
          <FieldError message={errors.confirm?.message} />
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[12.5px] leading-relaxed text-ink/70">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#20211F]" {...register("terms")} />
            <span>
              I agree to the{" "}
              <Link to="/terms" className="underline underline-offset-4">
                terms of service
              </Link>{" "}
              and confirm the work I publish is my own.
            </span>
          </label>
          <FieldError message={errors.terms?.message} />
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating portfolio…" : "Create my portfolio"}
        </Button>
      </form>
    </AuthShell>
  );
}
