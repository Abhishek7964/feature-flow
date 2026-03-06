// ─── Nested Layout ────────────────────────────────────────────────────────────
// Next.js Concept: Layouts wrap their children and persist across navigations.
// This dashboard layout adds its own sidebar specifically for admin pages.
// It sits INSIDE the root layout (layout nesting).

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import styles from "./dashboard.module.css";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // ─── Role-based access guard ──────────────────────────────────────────────
  // Double protection — middleware already blocks unauthenticated users,
  // but here we also check for ADMIN role specifically.
  if (!session || session.user.role !== "ADMIN") {
    redirect("/");
  }

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: "📊" },
    { href: "/dashboard/feedback", label: "Feedback", icon: "💬" },
    { href: "/dashboard/roadmap", label: "Roadmap", icon: "🗺️" },
    { href: "/dashboard/settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className={styles.layout}>
      {/* Admin Sidebar */}
      <aside className={styles.sidebar}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <span className={styles.logoIcon}>💡</span>
            <span className={styles.logoText}>FeatureFlow</span>
          </Link>
          <span className={styles.adminBadge}>Admin</span>
        </div>

        {/* Nav Items */}
        <nav className={styles.nav}>
          <p className={styles.navTitle}>Management</p>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navItem}>
              <span className={styles.navIcon}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Back to app */}
        <div className={styles.backToApp}>
          <Link href="/" className={styles.backLink}>
            ← Back to App
          </Link>
        </div>

        {/* User info */}
        <div className={styles.userArea}>
          {session.user.image && (
            <Image
              src={session.user.image}
              alt={session.user.name ?? "Admin"}
              width={32}
              height={32}
              className={styles.avatar}
            />
          )}
          <div className={styles.userText}>
            <span className={styles.userName}>{session.user.name}</span>
            <span className={styles.userRole}>Administrator</span>
          </div>
        </div>
      </aside>

      {/* Page Content */}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
