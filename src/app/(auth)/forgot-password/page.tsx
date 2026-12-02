import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";
import { recoveryEnabled } from "@/lib/auth/recovery-mail";

export const metadata = { title: "Forgot Password", description: "Request a password reset for your Wanderly account." };

export default function ForgotPasswordPage() {
  const available = recoveryEnabled();
  return <AuthCard title="Forgot Password" description="Enter your account email to request a password reset link.">
    {available ? <AuthForm mode="forgot" /> : <p role="status" className="mt-4 text-sm text-muted-foreground">Password recovery email is temporarily unavailable.</p>}
    <Link href="/login" className="mt-5 inline-block text-sm text-primary underline">Back to sign in</Link>
  </AuthCard>;
}
