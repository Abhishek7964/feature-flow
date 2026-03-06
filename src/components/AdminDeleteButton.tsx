"use client";

import { useTransition } from "react";
import { deleteFeedback } from "@/lib/actions";
import styles from "./AdminDeleteButton.module.css";

export function AdminDeleteButton({ feedbackId }: { feedbackId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    // Always confirm before destructive actions
    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback? This cannot be undone.",
    );
    if (!confirmed) return;

    startTransition(() => {
      deleteFeedback(feedbackId);
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className={`${styles.deleteBtn} ${isPending ? styles.pending : ""}`}
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
