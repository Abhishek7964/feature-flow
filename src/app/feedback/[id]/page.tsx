import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { StatusBadge } from "@/components/StatusBadge";
import { VoteButton } from "@/components/VoteButton";
import { CommentList } from "@/components/CommentList";
import { CommentForm } from "@/components/CommentForm";
import { AdminStatusSelect } from "@/components/AdminStatusSelect";
import { Sidebar } from "@/components/Sidebar";
import type { Metadata } from "next";
import styles from "./feedback.module.css";

interface PageProps {
  params: { id: string };
}

// ─── Dynamic Metadata ─────────────────────────────────────────────────────────
// Next.js Concept: generateMetadata is async and receives the same
// params as the page. Used for dynamic SEO per post.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const feedback = await prisma.feedback.findUnique({
    where: { id: params.id },
    select: { title: true, description: true },
  });
  if (!feedback) return { title: "Not Found" };
  return {
    title: feedback.title,
    description: feedback.description.slice(0, 160),
  };
}

export default async function FeedbackDetailPage({ params }: PageProps) {
  const session = await getServerSession(authOptions);

  const feedback = await prisma.feedback.findUnique({
    where: { id: params.id },
    include: {
      author: { select: { name: true, image: true } },
      board: { select: { name: true, slug: true } },
      _count: { select: { votes: true, comments: true } },
      votes: session?.user?.id ? { where: { userId: session.user.id } } : false,
    },
  });

  // ─── not-found ────────────────────────────────────────────────────────────
  if (!feedback) notFound();

  const hasVoted = Array.isArray(feedback.votes) && feedback.votes.length > 0;

  const boards = await prisma.board.findMany({
    include: { _count: { select: { feedbacks: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <Sidebar boards={boards} />

      {/* Main Content */}
      <div className={styles.main}>
        <div className={styles.container}>
          {/* Back */}
          <Link href="/" className={styles.backLink}>
            ← Back to Board
          </Link>

          <div className={styles.content}>
            {/* Left — Post Detail */}
            <div className={styles.postSection}>
              <div className={styles.card}>
                {/* Top meta */}
                <div className={styles.topMeta}>
                  {feedback.board && (
                    <span className={styles.boardTag}>
                      {feedback.board.name}
                    </span>
                  )}
                  <StatusBadge status={feedback.status} />
                </div>

                {/* Title + Description */}
                <h1 className={styles.title}>{feedback.title}</h1>
                <p className={styles.description}>{feedback.description}</p>

                {/* Author */}
                <div className={styles.authorRow}>
                  {feedback.author.image && (
                    <Image
                      src={feedback.author.image}
                      alt={feedback.author.name ?? "User"}
                      width={24}
                      height={24}
                      className={styles.avatar}
                    />
                  )}
                  <span className={styles.authorName}>
                    {feedback.author.name}
                  </span>
                  <span className={styles.dot}>·</span>
                  <span className={styles.date}>
                    {new Date(feedback.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                {/* Vote + Admin Actions */}
                <div className={styles.actions}>
                  <VoteButton
                    feedbackId={feedback.id}
                    voteCount={feedback._count.votes}
                    hasVoted={hasVoted}
                    isLoggedIn={!!session}
                  />

                  {/* Admin status change */}
                  {session?.user.role === "ADMIN" && (
                    <div className={styles.adminAction}>
                      <span className={styles.adminLabel}>Change status:</span>
                      <AdminStatusSelect
                        feedbackId={feedback.id}
                        currentStatus={feedback.status}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Comments Section */}
              <div className={styles.commentsSection} id="comments">
                <h2 className={styles.commentsTitle}>
                  {feedback._count.comments} Comment
                  {feedback._count.comments !== 1 ? "s" : ""}
                </h2>

                {/* Comment Form */}
                {session ? (
                  <CommentForm feedbackId={feedback.id} />
                ) : (
                  <div className={styles.loginPrompt}>
                    <Link href="/login" className={styles.loginLink}>
                      Sign in
                    </Link>{" "}
                    to leave a comment
                  </div>
                )}

                {/* ─── Streaming + Suspense ──────────────────────────────
                    Next.js Concept: CommentList is an async Server Component
                    wrapped in Suspense. It streams in independently after
                    the rest of the page has already loaded. */}
                <Suspense fallback={<CommentsSkeleton />}>
                  <CommentList feedbackId={feedback.id} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton for streaming fallback ─────────────────────────────────────────
function CommentsSkeleton() {
  return (
    <div className={styles.skeleton}>
      {[1, 2, 3].map((i) => (
        <div key={i} className={styles.skeletonCard}>
          <div className={styles.skeletonHeader}>
            <div className={styles.skeletonAvatar} />
            <div className={styles.skeletonName} />
          </div>
          <div className={styles.skeletonLine} />
          <div className={styles.skeletonLineShort} />
        </div>
      ))}
    </div>
  );
}
