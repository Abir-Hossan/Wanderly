"use client";

import { ErrorFallback } from "@/components/shared/error-fallback";

export default function ErrorBoundary({ retry }: Readonly<{ retry: () => void }>) {
  return <ErrorFallback retry={retry} />;
}
