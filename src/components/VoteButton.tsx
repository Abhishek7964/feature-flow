"use client";

import { useOptimistic, useTransition } from "react";
import { toggleVote } from "@/lib/actions";
import { useRouter } from "next/navigation";
import styles from "./VoteButton.module.css";

interface VoteButtonProps {
  feedbackId: string;
  voteCount: number;
  hasVoted: boolean;
  isLoggedIn: boolean;
}

export function VoteButton({
  feedbackId,
  voteCount,
  hasVoted,
  isLoggedIn,
}: VoteButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [optimisticState, addOptimistic] = useOptimistic(
    { count: voteCount, voted: hasVoted },
    (state) => ({
      count: state.voted ? state.count - 1 : state.count + 1,
      voted: !state.voted,
    }),
  );

  const handleVote = () => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    startTransition(async () => {
      addOptimistic(undefined);
      await toggleVote(feedbackId);
    });
  };

  return (
    <button
      onClick={handleVote}
      disabled={isPending}
      className={`${styles.voteBtn} ${optimisticState.voted ? styles.voted : ""} ${isPending ? styles.pending : ""}`}
    >
      {/* Canny style — count on top, arrow below */}
      <span className={styles.count}>{optimisticState.count}</span>
      <svg
        className={styles.arrow}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
