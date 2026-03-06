// ─── not-found.tsx ────────────────────────────────────────────────────────────
// Next.js Concept: This file renders when notFound() is called
// anywhere within this route segment or its children.

import Link from "next/link";
import styles from "./notfound.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <span className={styles.icon}>🔍</span>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Feedback not found</h2>
        <p className={styles.text}>
          This post doesn't exist or may have been removed.
        </p>
        <Link href="/" className={styles.btn}>
          Back to Board
        </Link>
      </div>
    </div>
  );
}
