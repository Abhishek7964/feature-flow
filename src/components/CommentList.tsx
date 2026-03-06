import Image from "next/image";
import { prisma } from "@/lib/prisma";
import styles from "./CommentList.module.css";

// ─── Derive type from Prisma query ────────────────────────────────────────────
// Instead of manually writing the type, we let Prisma generate it for us
// using Prisma.CommentGetPayload — this stays in sync with the schema automatically

type CommentWithAuthor = {
  id: string;
  body: string;
  createdAt: Date;
  author: {
    name: string | null;
    image: string | null;
  };
};
interface CommentListProps {
  feedbackId: string;
}

export async function CommentList({ feedbackId }: CommentListProps) {
  const comments = await prisma.comment.findMany({
    where: { feedbackId },
    include: {
      author: { select: { name: true, image: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  if (comments.length === 0) {
    return <p className={styles.empty}>No comments yet. Be the first!</p>;
  }

  return (
    <div className={styles.list} id="comments">
      {comments.map((comment: CommentWithAuthor) => (
        <div key={comment.id} className={styles.comment}>
          <div className={styles.commentHeader}>
            {comment.author.image && (
              <Image
                src={comment.author.image}
                alt={comment.author.name ?? "User"}
                width={28}
                height={28}
                className={styles.avatar}
              />
            )}
            <span className={styles.authorName}>{comment.author.name}</span>
            <span className={styles.date}>
              {new Date(comment.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <p className={styles.body}>{comment.body}</p>
        </div>
      ))}
    </div>
  );
}
