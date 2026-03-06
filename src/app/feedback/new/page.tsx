import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { NewFeedbackForm } from "@/components/NewFeedbackForm";
import { Sidebar } from "@/components/Sidebar";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./new.module.css";

export const metadata: Metadata = {
  title: "Submit Feedback",
};

export default async function NewFeedbackPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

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
          {/* Back link */}
          <Link href="/" className={styles.backLink}>
            ← Back to Board
          </Link>

          {/* Header */}
          <div className={styles.header}>
            <h1 className={styles.title}>Submit Feedback</h1>
            <p className={styles.subtitle}>
              Share an idea, report a bug or suggest an improvement
            </p>
          </div>

          {/* Form Card */}
          <div className={styles.card}>
            <NewFeedbackForm boards={boards} />
          </div>
        </div>
      </div>
    </div>
  );
}
