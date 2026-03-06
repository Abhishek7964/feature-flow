import Link from "next/link";
import styles from "./RoadmapColumn.module.css";

interface RoadmapItem {
  id: string;
  title: string;
  _count: { votes: number; comments: number };
}

interface RoadmapColumnProps {
  title: string;
  emoji: string;
  color: "blue" | "yellow" | "green";
  items: RoadmapItem[];
}

export function RoadmapColumn({
  title,
  emoji,
  color,
  items,
}: RoadmapColumnProps) {
  return (
    <div className={`${styles.column} ${styles[color]}`}>
      {/* Column Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.emoji}>{emoji}</span>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <span className={styles.count}>{items.length}</span>
      </div>

      {/* Cards */}
      <div className={styles.cards}>
        {items.length === 0 ? (
          <p className={styles.empty}>No items yet</p>
        ) : (
          items.map((item) => (
            <Link
              key={item.id}
              href={`/feedback/${item.id}`}
              className={styles.card}
            >
              <p className={styles.cardTitle}>{item.title}</p>
              <div className={styles.cardMeta}>
                <span>👍 {item._count.votes}</span>
                <span>💬 {item._count.comments}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
