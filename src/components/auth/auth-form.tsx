"use client";

import { createAuthClient } from "better-auth/react";
import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const auth = createAuthClient();
type Mode = "login" | "register" | "forgot" | "reset";
type State = { error?: string; success?: string };
const labels: Record<Mode, string> = { login: "Sign In", register: "Create Account", forgot: "Send Reset Link", reset: "Reset Password" };

export function AuthForm({ mode, next = "/profile", token, disabled = false }: Readonly<{ mode: Mode; next?: string; token?: string; disabled?: boolean }>) {
  const [state, action, pending] = useActionState(async (_state: State, data: FormData): Promise<State> => {
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const name = String(data.get("name") ?? "").trim();
    if ((mode === "register" || mode === "reset") && password !== data.get("confirmPassword")) {
      return { error: "The passwords must match." };
    }
    if (mode === "register" && name.length < 2) return { error: "Enter your full name." };

    try {
      if (mode === "login") {
        const { error } = await auth.signIn.email({ email, password, rememberMe: data.get("remember") === "on" });
        if (error?.status === 429) return { error: "Too many attempts. Try again shortly." };
        if (error) return { error: error.status >= 500 ? "Sign-in is temporarily unavailable." : "Check your email and password." };
      } else if (mode === "register") {
        const { error } = await auth.signUp.email({ name, email, password });
        if (error) return { error: "We could not create the account. Check your details or sign in if you already have an account." };
      } else if (mode === "forgot") {
        const { error } = await auth.requestPasswordReset({ email, redirectTo: window.location.origin + "/reset-password" });
        if (error?.status === 429) return { error: "Too many attempts. Try again shortly." };
        if (error) return { error: "Password recovery is temporarily unavailable. Please try again." };
        return { success: "If the address belongs to an account, a reset link will be sent." };
      } else {
        if (!token) return { error: "This reset link is missing or invalid." };
        const { error } = await auth.resetPassword({ token, newPassword: password });
        if (error) return { error: "This reset link is invalid or expired. Request a new link." };
        window.location.assign("/login?reset=1");
        return {};
      }

      window.location.assign(next);
      return {};
    } catch {
      return { error: "The request could not be completed. Please try again." };
    }
  }, {});

  return <form action={action} className="mt-6 grid gap-4">
    {mode === "register" && <label className="grid gap-1 text-sm font-semibold">Full name<Input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>}
    {mode !== "reset" && <label className="grid gap-1 text-sm font-semibold">Email address<Input name="email" type="email" autoComplete="email" required maxLength={254} /></label>}
    {mode !== "forgot" && <label className="grid gap-1 text-sm font-semibold">{mode === "reset" ? "New password" : "Password"}
      <Input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? undefined : 8} maxLength={128} />
    </label>}
    {(mode === "register" || mode === "reset") && <label className="grid gap-1 text-sm font-semibold">Confirm password<Input name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>}
    {mode === "login" && <label className="flex items-center gap-2 text-sm"><input name="remember" type="checkbox" />Keep me signed in</label>}
    <Button type="submit" disabled={disabled || pending}>{pending ? "Please wait…" : labels[mode]}</Button>
    {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
    {state.success && <p role="status" className="text-sm text-primary">{state.success}</p>}
  </form>;
}

export function SignOutButton() {
  const [state, action, pending] = useActionState(async (): Promise<State> => {
    try {
      const { error } = await auth.signOut();
      if (!error) {
        window.location.assign("/");
        return {};
      }
    } catch {
      // Leave the customer on the current page if the session could not be cleared.
    }
    return { error: "Sign-out is temporarily unavailable. Please try again." };
  }, {});

  return <form action={action}><Button type="submit" variant="outline" disabled={pending}>{pending ? "Signing out…" : "Sign out"}</Button>
    {state.error && <p role="alert" className="mt-2 text-sm text-destructive">{state.error}</p>}
  </form>;
}
