"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { SearchBar } from "./SearchBar";
import styles from "./Sidebar.module.css";

interface Board {
  id: string;
  name: string;
  slug: string;
  _count: { feedbacks: number };
}

interface SidebarProps {
  boards: Board[];
  currentBoard?: string;
  currentSearch?: string;
}

export function Sidebar({ boards, currentBoard, currentSearch }: SidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const handleBoardClick = (slug: string) => {
    const params = new URLSearchParams(window.location.search);
    if (slug) {
      params.set("board", slug);
    } else {
      params.delete("board");
    }
    // Reset status filter when switching boards
    params.delete("status");
    router.push(`/?${params.toString()}`);
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoIcon}>💡</span>
        <span className={styles.logoText}>FeatureFlow</span>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <SearchBar currentSearch={currentSearch} />
      </div>

      {/* Give Feedback Button */}
      <Link href="/feedback/new" className={styles.feedbackBtn}>
        + Give Feedback
      </Link>

      {/* Boards */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Boards</p>
        <nav className={styles.nav}>
          <button
            onClick={() => handleBoardClick("")}
            className={`${styles.navItem} ${!currentBoard ? styles.activeNavItem : ""}`}
          >
            <span className={styles.navLabel}>All Boards</span>
            <span className={styles.navCount}>
              {boards.reduce((acc, b) => acc + b._count.feedbacks, 0)}
            </span>
          </button>
          {boards.map((board) => (
            <button
              key={board.id}
              onClick={() => handleBoardClick(board.slug)}
              className={`${styles.navItem} ${currentBoard === board.slug ? styles.activeNavItem : ""}`}
            >
              <span className={styles.navLabel}>{board.name}</span>
              <span className={styles.navCount}>{board._count.feedbacks}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Links */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Navigate</p>
        <nav className={styles.nav}>
          <Link
            href="/roadmap"
            className={`${styles.navItem} ${pathname === "/roadmap" ? styles.activeNavItem : ""}`}
          >
            <span className={styles.navLabel}>🗺️ Roadmap</span>
          </Link>
          {session?.user.role === "ADMIN" && (
            <Link
              href="/dashboard"
              className={`${styles.navItem} ${pathname.startsWith("/dashboard") ? styles.activeNavItem : ""}`}
            >
              <span className={styles.navLabel}>⚙️ Dashboard</span>
            </Link>
          )}
        </nav>
      </div>

      {/* User Area */}
      <div className={styles.userArea}>
        {session ? (
          <div className={styles.userInfo}>
            {session.user.image && (
              <Image
                src={session.user.image}
                alt={session.user.name ?? "User"}
                width={32}
                height={32}
                className={styles.avatar}
              />
            )}
            <div className={styles.userText}>
              <span className={styles.userName}>{session.user.name}</span>
              <span className={styles.userRole}>
                {session.user.role === "ADMIN" ? "Admin" : "Member"}
              </span>
            </div>
            <button
              onClick={() => signOut()}
              className={styles.signOutBtn}
              title="Sign out"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                width={16}
                height={16}
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        ) : (
          <Link href="/login" className={styles.signInBtn}>
            Sign in
          </Link>
        )}
      </div>
    </aside>
  );
}
