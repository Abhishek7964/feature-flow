import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import styles from "./overview.module.css";

export const metadata: Metadata = { title: "Dashboard Overview" };

type StatusGroup = {
  status: string;
  _count: { _all: number };
};

type RecentFeedback = {
  id: string;
  title: string;
  createdAt: Date;
  board: { name: string } | null;
  author: { name: string | null; image: string | null };
  _count: { votes: number; comments: number };
};

// ─── SSR — always fresh data ──────────────────────────────────────────────────
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [
    totalFeedback,
    totalVotes,
    totalComments,
    totalUsers,
    byStatus,
    recentFeedback,
  ] = await Promise.all([
    prisma.feedback.count(),
    prisma.vote.count(),
    prisma.comment.count(),
    prisma.user.count(),
    prisma.feedback.groupBy({
      by: ["status"],
      _count: { _all: true },
      orderBy: { _count: { status: "desc" } },
    }),
    prisma.feedback.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { name: true, image: true } },
        _count: { select: { votes: true, comments: true } },
        board: { select: { name: true } },
      },
    }),
  ]);

  const stats = [
    {
      label: "Total Feedback",
      value: totalFeedback,
      icon: "💬",
      color: "blue",
    },
    { label: "Total Votes", value: totalVotes, icon: "👍", color: "indigo" },
    { label: "Comments", value: totalComments, icon: "💭", color: "purple" },
    { label: "Users", value: totalUsers, icon: "👥", color: "green" },
  ];

  const STATUS_LABELS: Record<string, string> = {
    OPEN: "Open",
    UNDER_REVIEW: "Under Review",
    PLANNED: "Planned",
    IN_PROGRESS: "In Progress",
    DONE: "Done",
    CLOSED: "Closed",
  };

  const STATUS_COLORS: Record<string, string> = {
    OPEN: styles.statusOpen,
    UNDER_REVIEW: styles.statusUnderReview,
    PLANNED: styles.statusPlanned,
    IN_PROGRESS: styles.statusInProgress,
    DONE: styles.statusDone,
    CLOSED: styles.statusClosed,
  };

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.header}>
        <h1 className={styles.heading}>Overview</h1>
        <p className={styles.subheading}>
          Welcome back! Here's what's happening.
        </p>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`${styles.statCard} ${styles[stat.color]}`}
          >
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        {/* Feedback by Status */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Feedback by Status</h2>
          <div className={styles.statusList}>
            {byStatus.map((s: StatusGroup) => (
              <div key={s.status} className={styles.statusRow}>
                <div className={styles.statusLeft}>
                  <span
                    className={`${styles.statusDot} ${STATUS_COLORS[s.status]}`}
                  />
                  <span className={styles.statusName}>
                    {STATUS_LABELS[s.status] ?? s.status}
                  </span>
                </div>
                <div className={styles.statusRight}>
                  <div
                    className={styles.statusBar}
                    style={{
                      width: `${(s._count._all / totalFeedback) * 100}%`,
                    }}
                  />
                  <span className={styles.statusCount}>{s._count._all}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Feedback */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Recent Feedback</h2>
          <div className={styles.recentList}>
            {recentFeedback.map((fb: RecentFeedback) => (
              <div key={fb.id} className={styles.recentItem}>
                <div className={styles.recentInfo}>
                  <p className={styles.recentTitle}>{fb.title}</p>
                  <p className={styles.recentMeta}>
                    {fb.board?.name ?? "General"} ·{" "}
                    {new Date(fb.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className={styles.recentCounts}>
                  <span>👍 {fb._count.votes}</span>
                  <span>💬 {fb._count.comments}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
