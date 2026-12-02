"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export type FormState = { error?: string; success?: string };
type FormAction = (state: FormState, data: FormData) => Promise<FormState>;

export function useRetainedFormAction(action: FormAction) {
  const [state, submitAction, pending] = useActionState(action, {});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    startTransition(() => submitAction(data));
  }

  return { state, submitAction, onSubmit, pending };
}

export function ActionForm({ action, submit, children, className = "grid gap-4", busyLabel = "Submitting…" }: Readonly<{
  action: FormAction;
  submit: string;
  children: ReactNode;
  className?: string;
  busyLabel?: string;
}>) {
  const { state, submitAction, onSubmit, pending } = useRetainedFormAction(action);
  return <form action={submitAction} onSubmit={onSubmit} aria-busy={pending} className={className}>
    {children}
    <Button type="submit" disabled={pending} className="w-fit">{pending ? busyLabel : submit}</Button>
    {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
    {state.success && <p role="status" className="text-sm text-primary">{state.success}</p>}
  </form>;
}
