import NextAuth, { type NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  // 🔌 Prisma Adapter — stores users, sessions, accounts in SQLite
  adapter: PrismaAdapter(prisma) as any,

  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    // 🔑 This runs every time a session is accessed
    // We attach id and role to the session so we can use
    // them anywhere via getServerSession() or useSession()
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.role = (user as any).role;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login", // Use our custom login page instead of NextAuth default
    error: "/login", // Redirect auth errors to login page
  },

  session: {
    strategy: "database", // Store sessions in SQLite (not JWT)
  },
};

const handler = NextAuth(authOptions);

// Next.js App Router requires named exports for each HTTP method
export { handler as GET, handler as POST };
