import styles from "./StatusBadge.module.css";

// Pure Server Component — no interactivity needed, just displays a badge
// No "use client" needed here since there are no hooks or browser events

const STATUS_LABELS: Record<string, string> = {
  OPEN: "Open",
  UNDER_REVIEW: "Under Review",
  PLANNED: "Planned",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
  CLOSED: "Closed",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`${styles.badge} ${styles[status.toLowerCase().replace("_", "")]}`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
