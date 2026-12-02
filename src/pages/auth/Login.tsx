import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { useArchi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { AuthError, AuthShell } from "./AuthShell";

const schema = z.object({
  email: z.string().min(1, "Enter your email address.").email("That doesn’t look like a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { signIn } = useArchi();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string>();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });

  const from = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  async function onSubmit(values: FormValues) {
    setError(undefined);
    const result = await signIn(values.email, values.password);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate(from, { replace: true });
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your portfolio."
      image="/images/library.jpg"
      quote="The work is already done. This is just where it lives."
      attribution="Archi — for students"
      footer={
        <>
          New to Archi?{" "}
          <Link to="/signup" className="font-medium text-ink underline underline-offset-4">
            Create a portfolio
          </Link>
        </>
      }
    >
      <AuthError message={error} />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" placeholder="you@university.edu.et" autoComplete="email" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="password" className="font-display text-[11px] font-medium uppercase tracking-wider2 text-muted">
              Password
            </label>
            <Link to="/forgot-password" className="text-[11.5px] text-muted underline underline-offset-4 hover:text-ink">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              className="pr-12"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <FieldError message={errors.password?.message} />
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>

    </AuthShell>
  );
}
