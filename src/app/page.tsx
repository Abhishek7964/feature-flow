// ─── Server Component (SSR) ───────────────────────────────────────────────────
// This page always fetches fresh data on every request.
// Next.js Concept: By default App Router caches aggressively.
// export const dynamic = 'force-dynamic' opts into SSR behavior.

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { FeedbackCard } from "@/components/FeedbackCard";
import { FilterBar } from "@/components/FilterBar";
import { Sidebar } from "@/components/Sidebar";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Feedback Board",
  description: "Browse and vote on product feedback",
};

type FeedbackWithRelations = {
  id: string;
  title: string;
  description: string;
  status: string;
  category: string;
  createdAt: Date;
  author: { name: string | null; image: string | null };
  board: { name: string; slug: string } | null;
  _count: { votes: number; comments: number };
  votes: { userId: string }[] | false;
};

interface PageProps {
  searchParams: {
    status?: string;
    sort?: string;
    board?: string;
    search?: string;
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const session = await getServerSession(authOptions);
  const { status, sort = "votes", board, search } = searchParams;

  // ─── Fetch boards for sidebar ─────────────────────────────────────────────
  const boards = await prisma.board.findMany({
    include: {
      _count: { select: { feedbacks: true } },
    },
    orderBy: { name: "asc" },
  });

  // ─── Fetch feedback with filters ──────────────────────────────────────────
  const feedbacks = await prisma.feedback.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(board ? { board: { slug: board } } : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search } },
              { description: { contains: search } },
            ],
          }
        : {}),
    },
    include: {
      author: { select: { name: true, image: true } },
      board: { select: { name: true, slug: true } },
      _count: { select: { votes: true, comments: true } },
      votes: session?.user?.id ? { where: { userId: session.user.id } } : false,
    },
    orderBy:
      sort === "newest"
        ? { createdAt: "desc" }
        : sort === "oldest"
          ? { createdAt: "asc" }
          : { createdAt: "desc" },
  });

  // Sort by votes count client side
  const sorted =
    sort === "votes"
      ? [...feedbacks].sort((a, b) => b._count.votes - a._count.votes)
      : feedbacks;

  return (
    <div className={styles.layout}>
      {/* Left Sidebar */}
      <Sidebar boards={boards} currentBoard={board} currentSearch={search} />

      {/* Main Content */}
      <div className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.heading}>Feedback Board</h1>
            <p className={styles.subheading}>
              {sorted.length} idea{sorted.length !== 1 ? "s" : ""} submitted
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <FilterBar currentStatus={status} currentSort={sort} />

        {/* Feedback List */}
        <div className={styles.list}>
          {sorted.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>💡</span>
              <h3 className={styles.emptyTitle}>No feedback found</h3>
              <p className={styles.emptyText}>
                {search
                  ? `No results for "${search}"`
                  : "Be the first to submit an idea!"}
              </p>
            </div>
          ) : (
            sorted.map((fb: FeedbackWithRelations) => (
              <FeedbackCard
                key={fb.id}
                feedback={fb}
                hasVoted={Array.isArray(fb.votes) && fb.votes.length > 0}
                currentUserId={session?.user?.id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
