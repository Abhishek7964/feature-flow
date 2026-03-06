import Link from "next/link";
import Image from "next/image";
import { StatusBadge } from "./StatusBadge";
import { VoteButton } from "./VoteButton";
import styles from "./FeedbackCard.module.css";

interface FeedbackCardProps {
  feedback: {
    id: string;
    title: string;
    description: string;
    status: string;
    category: string;
    createdAt: Date;
    author: { name: string | null; image: string | null };
    board: { name: string; slug: string } | null;
    _count: { votes: number; comments: number };
  };
  hasVoted: boolean;
  currentUserId?: string;
}

export function FeedbackCard({
  feedback,
  hasVoted,
  currentUserId,
}: FeedbackCardProps) {
  return (
    <div className={styles.card}>
      {/* Vote Button */}
      <VoteButton
        feedbackId={feedback.id}
        voteCount={feedback._count.votes}
        hasVoted={hasVoted}
        isLoggedIn={!!currentUserId}
      />

      {/* Main Content */}
      <div className={styles.content}>
        <Link href={`/feedback/${feedback.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{feedback.title}</h3>
          <p className={styles.description}>{feedback.description}</p>
        </Link>

        {/* Footer */}
        <div className={styles.footer}>
          {/* Left — board tag + status */}
          <div className={styles.tags}>
            {feedback.board && (
              <span className={styles.boardTag}>{feedback.board.name}</span>
            )}
            <StatusBadge status={feedback.status} />
          </div>

          {/* Right — author + comments + date */}
          <div className={styles.meta}>
            <div className={styles.author}>
              {feedback.author.image && (
                <Image
                  src={feedback.author.image}
                  alt={feedback.author.name ?? "User"}
                  width={18}
                  height={18}
                  className={styles.avatar}
                />
              )}
              <span>{feedback.author.name}</span>
            </div>

            <span className={styles.dot}>·</span>

            <Link
              href={`/feedback/${feedback.id}#comments`}
              className={styles.commentsLink}
            >
              💬 {feedback._count.comments}
            </Link>

            <span className={styles.dot}>·</span>

            <span className={styles.date}>
              {new Date(feedback.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
