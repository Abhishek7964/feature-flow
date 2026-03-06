import { DefaultSession } from "next-auth";

// ─── Extend NextAuth Types ────────────────────────────────────────────────────
// By default, NextAuth's session object only has: name, email, image.
// We need to add our custom fields: id and role.
// This is called "module augmentation" in TypeScript —
// we're extending an existing type without modifying the library itself.

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "USER" | "ADMIN";
    } & DefaultSession["user"]; // keeps the default name, email, image fields
  }

  interface User {
    role: "USER" | "ADMIN";
  }
}
