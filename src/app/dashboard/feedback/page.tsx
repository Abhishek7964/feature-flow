import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/StatusBadge";
import { AdminStatusSelect } from "@/components/AdminStatusSelect";
import { AdminDeleteButton } from "@/components/AdminDeleteButton";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./feedback.module.css";

export const metadata: Metadata = { title: "Manage Feedback" };
export const dynamic = "force-dynamic";

type FeedbackRow = {
  id: string;
  title: string;
  status: string;
  category: string;
  createdAt: Date;
  author: { name: string | null };
  board: { name: string } | null;
  _count: { votes: number; comments: number };
};

export default async function DashboardFeedbackPage() {
  const feedbacks = await prisma.feedback.findMany({
    include: {
      author: { select: { name: true } },
      board: { select: { name: true } },
      _count: { select: { votes: true, comments: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Manage Feedback</h1>
          <p className={styles.subheading}>
            {feedbacks.length} total submissions
          </p>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th className={styles.th}>Title</th>
              <th className={styles.th}>Board</th>
              <th className={styles.th}>Author</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th}>Votes</th>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((fb: FeedbackRow) => (
              <tr key={fb.id} className={styles.row}>
                {/* Title */}
                <td className={styles.td}>
                  <Link
                    href={`/feedback/${fb.id}`}
                    className={styles.titleLink}
                  >
                    {fb.title}
                  </Link>
                </td>

                {/* Board */}
                <td className={styles.td}>
                  <span className={styles.boardTag}>
                    {fb.board?.name ?? "General"}
                  </span>
                </td>

                {/* Author */}
                <td className={styles.td}>
                  <span className={styles.author}>{fb.author.name}</span>
                </td>

                {/* Status */}
                <td className={styles.td}>
                  <AdminStatusSelect
                    feedbackId={fb.id}
                    currentStatus={fb.status}
                  />
                </td>

                {/* Votes */}
                <td className={styles.td}>
                  <div className={styles.counts}>
                    <span>👍 {fb._count.votes}</span>
                    <span>💬 {fb._count.comments}</span>
                  </div>
                </td>

                {/* Date */}
                <td className={styles.td}>
                  <span className={styles.date}>
                    {new Date(fb.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </td>

                {/* Actions */}
                <td className={styles.td}>
                  <div className={styles.actions}>
                    <Link
                      href={`/feedback/${fb.id}`}
                      className={styles.viewBtn}
                    >
                      View
                    </Link>
                    <AdminDeleteButton feedbackId={fb.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {feedbacks.length === 0 && (
          <div className={styles.empty}>
            <p>No feedback submitted yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
