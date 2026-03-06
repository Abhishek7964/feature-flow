import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { LoginButton } from "@/components/LoginButton";
import type { Metadata } from "next";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "Sign In",
};

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>💡</span>
          <span className={styles.logoText}>FeatureFlow</span>
        </div>

        {/* Heading */}
        <div className={styles.heading}>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>
            Sign in to submit ideas, vote and leave comments
          </p>
        </div>

        {/* GitHub Login Button */}
        <LoginButton />

        {/* Footer note */}
        <p className={styles.note}>
          By signing in you agree to our terms of service and privacy policy
        </p>
      </div>
    </div>
  );
}
