"use client";

// ─── useTransition + Server Action ───────────────────────────────────────────
// Next.js Concept: useTransition lets us call a Server Action without
// blocking the UI. While the action is running:
// - isPending = true (we can show loading state)
// - The UI remains interactive (not frozen)
// This is different from useFormStatus which only works inside forms.

import { useTransition } from "react";
import { updateFeedbackStatus } from "@/lib/actions";
import styles from "./AdminStatusSelect.module.css";

const STATUSES = [
  { value: "OPEN", label: "Open" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "PLANNED", label: "Planned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
  { value: "CLOSED", label: "Closed" },
];

interface AdminStatusSelectProps {
  feedbackId: string;
  currentStatus: string;
}

export function AdminStatusSelect({
  feedbackId,
  currentStatus,
}: AdminStatusSelectProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={currentStatus}
      disabled={isPending}
      onChange={(e) => {
        startTransition(() => {
          updateFeedbackStatus(feedbackId, e.target.value);
        });
      }}
      className={`${styles.select} ${isPending ? styles.pending : ""}`}
    >
      {STATUSES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
}
