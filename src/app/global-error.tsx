"use client";

import { ErrorFallback } from "@/components/shared/error-fallback";

import "./globals.css";

export default function GlobalError({ retry }: Readonly<{ retry: () => void }>) {
  return (
    <html lang="en">
      <body>
        <ErrorFallback retry={retry} />
      </body>
    </html>
  );
}
