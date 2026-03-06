"use client";

// ─── Why this file exists ─────────────────────────────────────────────────────
// Next.js Concept: SessionProvider from NextAuth uses React Context internally.
// React Context requires a Client Component boundary ("use client").
// But we want our root layout.tsx to stay a Server Component.
// Solution: Extract SessionProvider into its own Client Component wrapper,
// then import THAT into layout.tsx. This is a common Next.js pattern.

import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
