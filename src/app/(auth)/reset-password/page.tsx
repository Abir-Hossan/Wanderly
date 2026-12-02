import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Wanderly account.",
  referrer: "no-referrer",
};

export default async function ResetPasswordPage({ searchParams }: Readonly<{ searchParams: Promise<{ token?: string; error?: string }> }>) {
  const { token, error } = await searchParams;
  const valid = typeof token === "string" && token.length > 0 && token.length <= 512 && !error;
  return <AuthCard title="Reset Password" description="Choose a new password for your Wanderly account.">
    {valid ? <AuthForm mode="reset" token={token} /> : <p role="alert" className="mt-4 text-sm text-destructive">This reset link is missing, invalid or expired.</p>}
    <Link href="/forgot-password" className="mt-5 inline-block text-sm text-primary underline">Request a new link</Link>
  </AuthCard>;
}
