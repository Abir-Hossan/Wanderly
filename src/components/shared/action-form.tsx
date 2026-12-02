"use client";

import { useActionState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export type FormState = { error?: string; success?: string };

export function ActionForm({ action, submit, children, className = "grid gap-4", busyLabel = "Submitting…" }: Readonly<{
  action: (state: FormState, data: FormData) => Promise<FormState>;
  submit: string;
  children: ReactNode;
  className?: string;
  busyLabel?: string;
}>) {
  const [state, submitAction, pending] = useActionState(action, {});
  return <form action={submitAction} className={className}>
    {children}
    <Button type="submit" disabled={pending} className="w-fit">{pending ? busyLabel : submit}</Button>
    {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
    {state.success && <p role="status" className="text-sm text-primary">{state.success}</p>}
  </form>;
}
