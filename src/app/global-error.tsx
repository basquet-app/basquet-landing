"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import "./globals.css";

type GlobalErrorProps = { error: unknown; retry: () => void };

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
  return (
    <html lang="en" data-theme="dark">
      <body className="grid min-h-dvh place-items-center p-6 text-center">
        <title>Something broke · Basquet</title>
        <div className="flex max-w-md flex-col items-center gap-4">
          <h1 className="text-page">Something broke on our side</h1>
          <p className="text-lead text-ink-2">We’ve been alerted and are fixing it now.</p>
          <button type="button" onClick={retry} className="h-14 rounded-full bg-lime px-6 text-lead font-semibold text-on-lime focus-ring">
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
