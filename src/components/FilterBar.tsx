"use client";

import { useRouter, usePathname } from "next/navigation";
import styles from "./FilterBar.module.css";

const STATUSES = [
  { value: "", label: "All" },
  { value: "OPEN", label: "Open" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "PLANNED", label: "Planned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "DONE", label: "Done" },
];

const SORTS = [
  { value: "votes", label: "Top Voted" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

interface FilterBarProps {
  currentStatus?: string;
  currentSort?: string;
}

export function FilterBar({
  currentStatus,
  currentSort = "votes",
}: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className={styles.wrapper}>
      {/* Status Tabs — Canny style horizontal tabs */}
      <div className={styles.tabs}>
        {STATUSES.map((s) => (
          <button
            key={s.value}
            onClick={() => updateParam("status", s.value)}
            className={`${styles.tab} ${
              (currentStatus ?? "") === s.value ? styles.activeTab : ""
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className={styles.sortWrapper}>
        <span className={styles.sortLabel}>Sort by:</span>
        <select
          value={currentSort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className={styles.sortSelect}
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
