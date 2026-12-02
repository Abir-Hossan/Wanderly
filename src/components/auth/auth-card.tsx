import type { ReactNode } from "react";

export function AuthCard({ title, description, children }: Readonly<{ title: string; description: string; children: ReactNode }>) {
  return <div className="page-container grid place-items-center py-14 sm:py-20">
    <section aria-labelledby="auth-title" className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8">
      <h1 id="auth-title" className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {children}
    </section>
  </div>;
}
