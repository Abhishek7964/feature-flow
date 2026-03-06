import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import styles from "./settings.module.css";

export const metadata: Metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

type Board = {
  id: string;
  name: string;
  slug: string;
  _count: { feedbacks: number };
};

type StackItem = {
  label: string;
  value: string;
  icon: string;
};

export default async function SettingsPage() {
  const boards = await prisma.board.findMany({
    include: {
      _count: { select: { feedbacks: true } },
    },
    orderBy: { name: "asc" },
  });

  const totalFeedback = await prisma.feedback.count();
  const totalUsers = await prisma.user.count();

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.heading}>Settings</h1>
        <p className={styles.subheading}>
          Manage your boards and app configuration
        </p>
      </div>

      {/* App Info */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>App Info</h2>
        <div className={styles.card}>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>App Name</span>
              <span className={styles.infoValue}>FeatureFlow</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Total Feedback</span>
              <span className={styles.infoValue}>{totalFeedback}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Total Users</span>
              <span className={styles.infoValue}>{totalUsers}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Total Boards</span>
              <span className={styles.infoValue}>{boards.length}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Database</span>
              <span className={styles.infoValue}>SQLite + Prisma</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Auth Provider</span>
              <span className={styles.infoValue}>GitHub OAuth</span>
            </div>
          </div>
        </div>
      </div>

      {/* Boards */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Boards</h2>
            <p className={styles.sectionSubtitle}>
              Boards are categories for organizing feedback
            </p>
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.boardList}>
            {boards.map((board: Board) => (
              <div key={board.id} className={styles.boardItem}>
                <div className={styles.boardInfo}>
                  <div className={styles.boardIcon}>📋</div>
                  <div>
                    <p className={styles.boardName}>{board.name}</p>
                    <p className={styles.boardSlug}>/{board.slug}</p>
                  </div>
                </div>
                <div className={styles.boardMeta}>
                  <span className={styles.boardCount}>
                    {board._count.feedbacks} posts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Tech Stack</h2>
        <div className={styles.card}>
          <div className={styles.stackGrid}>
            {[
              {
                label: "Framework",
                value: "Next.js 15 (App Router)",
                icon: "⚡",
              },
              { label: "Database", value: "SQLite", icon: "🗄️" },
              { label: "ORM", value: "Prisma v5", icon: "🔷" },
              { label: "Auth", value: "NextAuth.js v4", icon: "🔐" },
              { label: "Styling", value: "CSS Modules", icon: "🎨" },
              { label: "Deployment", value: "Vercel", icon: "🚀" },
            ].map((item: StackItem) => (
              <div key={item.label} className={styles.stackItem}>
                <span className={styles.stackIcon}>{item.icon}</span>
                <div>
                  <p className={styles.stackLabel}>{item.label}</p>
                  <p className={styles.stackValue}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
