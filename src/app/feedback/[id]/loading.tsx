// ─── loading.tsx ──────────────────────────────────────────────────────────────
// Next.js Concept: loading.tsx is automatically shown while the page's
// async Server Component fetches data. Built on top of React Suspense.
// No manual loading state needed!

import styles from "./feedback.module.css";

export default function FeedbackDetailLoading() {
  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        <div className={styles.container}>
          {/* Back link skeleton */}
          <div className={`${styles.skeletonLine} ${styles.skeletonBack}`} />

          <div className={styles.content}>
            <div className={styles.postSection}>
              {/* Post card skeleton */}
              <div className={styles.card}>
                <div className={styles.skeleton}>
                  <div
                    className={`${styles.skeletonLine} ${styles.skeletonTag}`}
                  />
                  <div
                    className={`${styles.skeletonLine} ${styles.skeletonTitle}`}
                  />
                  <div className={styles.skeletonLine} />
                  <div className={styles.skeletonLine} />
                  <div className={styles.skeletonLineShort} />
                </div>
              </div>

              {/* Comments skeleton */}
              <div className={styles.commentsSection}>
                <div
                  className={`${styles.skeletonLine} ${styles.skeletonSubtitle}`}
                />
                <div className={styles.skeleton}>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={styles.skeletonCard}>
                      <div className={styles.skeletonHeader}>
                        <div className={styles.skeletonAvatar} />
                        <div className={styles.skeletonName} />
                      </div>
                      <div className={styles.skeletonLine} />
                      <div className={styles.skeletonLineShort} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
