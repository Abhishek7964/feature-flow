import { prisma } from "@/lib/prisma";
import { RoadmapColumn } from "@/components/RoadmapColumn";
import { AdminStatusSelect } from "@/components/AdminStatusSelect";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./roadmap.module.css";

export const metadata: Metadata = { title: "Roadmap Management" };
export const dynamic = "force-dynamic";

type RoadmapItem = {
  id: string;
  title: string;
  status: string;
  _count: { votes: number; comments: number };
};

export default async function DashboardRoadmapPage() {
  const feedbacks = await prisma.feedback.findMany({
    where: {
      status: { in: ["PLANNED", "IN_PROGRESS", "DONE"] },
    },
    include: {
      _count: { select: { votes: true, comments: true } },
      board: { select: { name: true } },
      author: { select: { name: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  // Also fetch non-roadmap items so admin can add them
  const openFeedbacks = await prisma.feedback.findMany({
    where: {
      status: { in: ["OPEN", "UNDER_REVIEW", "CLOSED"] },
    },
    include: {
      _count: { select: { votes: true, comments: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const planned = feedbacks.filter((f: RoadmapItem) => f.status === "PLANNED");
  const inProgress = feedbacks.filter(
    (f: RoadmapItem) => f.status === "IN_PROGRESS",
  );
  const done = feedbacks.filter((f: RoadmapItem) => f.status === "DONE");

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Roadmap Management</h1>
          <p className={styles.subheading}>
            Manage what's planned, in progress and done
          </p>
        </div>
        <div className={styles.headerStats}>
          <span className={styles.stat}>📋 {planned.length} Planned</span>
          <span className={styles.stat}>
            🚧 {inProgress.length} In Progress
          </span>
          <span className={styles.stat}>✅ {done.length} Done</span>
        </div>
      </div>

      {/* Kanban Board */}
      <div className={styles.columns}>
        <RoadmapColumn
          title="Planned"
          emoji="📋"
          color="blue"
          items={planned}
        />
        <RoadmapColumn
          title="In Progress"
          emoji="🚧"
          color="yellow"
          items={inProgress}
        />
        <RoadmapColumn title="Done" emoji="✅" color="green" items={done} />
      </div>

      {/* Non-roadmap items — admin can promote them */}
      {openFeedbacks.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Not on Roadmap Yet
            <span className={styles.sectionCount}>{openFeedbacks.length}</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Change status to add these to the roadmap
          </p>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead className={styles.thead}>
                <tr>
                  <th className={styles.th}>Title</th>
                  <th className={styles.th}>Current Status</th>
                  <th className={styles.th}>Votes</th>
                  <th className={styles.th}>Change Status</th>
                </tr>
              </thead>
              <tbody>
                {openFeedbacks.map((fb: RoadmapItem) => (
                  <tr key={fb.id} className={styles.row}>
                    <td className={styles.td}>
                      <Link
                        href={`/feedback/${fb.id}`}
                        className={styles.titleLink}
                      >
                        {fb.title}
                      </Link>
                    </td>
                    <td className={styles.td}>
                      <span className={styles.statusChip}>
                        {fb.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className={styles.td}>
                      <span className={styles.votes}>👍 {fb._count.votes}</span>
                    </td>
                    <td className={styles.td}>
                      <AdminStatusSelect
                        feedbackId={fb.id}
                        currentStatus={fb.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
