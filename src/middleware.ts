export { default } from "next-auth/middleware";

// ─── Route Protection via Middleware ──────────────────────────────────────────
// Next.js Concept: Middleware runs on the Edge BEFORE a request is processed.
// It intercepts requests and can redirect, rewrite, or modify them.
//
// Here we use NextAuth's built-in middleware which checks if a session exists.
// If no session → automatically redirects to our /login page.
// If session exists → request goes through normally.

export const config = {
  matcher: [
    "/dashboard/:path*", // Protects /dashboard, /dashboard/feedback, /dashboard/roadmap etc.
    "/feedback/new", // Only logged-in users can submit feedback
  ],
};
