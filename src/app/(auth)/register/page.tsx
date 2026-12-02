import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { AuthForm } from "@/components/auth/auth-form";
import { customerReturnPath } from "@/lib/auth/return-path";

export const metadata = { title: "Create an Account", description: "Create a Wanderly account to save trips and request bookings." };

export default async function RegisterPage({ searchParams }: Readonly<{ searchParams: Promise<{ next?: string }> }>) {
  const { next } = await searchParams;
  const path = customerReturnPath(typeof next === "string" ? next : undefined);
  return <AuthCard title="Create an Account" description="Save journeys and keep your travel requests in one place.">
    <AuthForm mode="register" next={path} />
    <p className="mt-5 text-sm">Already have an account? <Link href={`/login?next=${encodeURIComponent(path)}`} className="text-primary underline">Sign in</Link></p>
  </AuthCard>;
}
