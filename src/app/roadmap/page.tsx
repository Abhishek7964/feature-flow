import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/Sidebar";
import { RoadmapColumn } from "@/components/RoadmapColumn";
import type { Metadata } from "next";
import styles from "./roadmap.module.css";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "See what we are working on",
};

type FeedbackItem = {
  id: string;
  title: string;
  status: string;
  updatedAt: Date;
  _count: { votes: number; comments: number };
};

// ─── ISR ──────────────────────────────────────────────────────────────────────
// Next.js Concept: revalidate = 60 means this page is statically generated
// but refreshed every 60 seconds in the background (ISR).
// Perfect for roadmap — doesn't need to be real-time like the feedback board.
export const revalidate = 60;

export default async function RoadmapPage() {
  const boards = await prisma.board.findMany({
    include: { _count: { select: { feedbacks: true } } },
    orderBy: { name: "asc" },
  });

  const feedbacks = await prisma.feedback.findMany({
    where: {
      status: { in: ["PLANNED", "IN_PROGRESS", "DONE"] },
    },
    include: {
      _count: { select: { votes: true, comments: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const planned = feedbacks.filter((f: FeedbackItem) => f.status === "PLANNED");
  const inProgress = feedbacks.filter(
    (f: FeedbackItem) => f.status === "IN_PROGRESS",
  );
  const done = feedbacks.filter((f: FeedbackItem) => f.status === "DONE");

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <Sidebar boards={boards} />

      {/* Main Content */}
      <div className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.heading}>Roadmap</h1>
            <p className={styles.subheading}>
              Track what we're planning, building and shipping
            </p>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{planned.length}</span>
              <span className={styles.statLabel}>Planned</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{inProgress.length}</span>
              <span className={styles.statLabel}>In Progress</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{done.length}</span>
              <span className={styles.statLabel}>Done</span>
            </div>
          </div>
        </div>

        {/* Kanban Columns */}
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
      </div>
    </div>
  );
}
