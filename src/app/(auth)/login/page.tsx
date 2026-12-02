import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";
import { customerReturnPath } from "@/lib/auth/return-path";
import { getCustomerSession } from "@/lib/auth/customer";

export const metadata = { title: "Sign In", description: "Sign in to manage your Wanderly trips, profile, and wishlist." };

export default async function LoginPage({ searchParams }: Readonly<{ searchParams: Promise<{ next?: string; reset?: string }> }>) {
  const query = await searchParams;
  const next = customerReturnPath(typeof query.next === "string" ? query.next : undefined);
  if (await getCustomerSession()) redirect(next);
  return <AuthCard title="Sign In" description="Access your saved journeys, profile and booking requests.">
    {query.reset === "1" && <p role="status" className="mt-4 text-sm text-primary">Your password was updated. Sign in to continue.</p>}
    <AuthForm mode="login" next={next} />
    <div className="mt-5 flex justify-between gap-3 text-sm text-primary">
      <Link href="/forgot-password" className="underline">Forgot password?</Link>
      <Link href={`/register?next=${encodeURIComponent(next)}`} className="underline">Create an account</Link>
    </div>
  </AuthCard>;
}
