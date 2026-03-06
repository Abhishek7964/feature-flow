"use client";

import { useFormStatus } from "react-dom";
import { createFeedback } from "@/lib/actions";
import styles from "./NewFeedbackForm.module.css";

interface Board {
  id: string;
  name: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={styles.submitBtn}>
      {pending ? "Submitting..." : "Submit Feedback"}
    </button>
  );
}

export function NewFeedbackForm({ boards }: { boards: Board[] }) {
  return (
    <form action={createFeedback} className={styles.form}>
      {/* Title */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Title <span className={styles.required}>*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          minLength={5}
          maxLength={120}
          placeholder="Short, descriptive title"
          className={styles.input}
        />
        <p className={styles.hint}>Summarize your idea in a few words</p>
      </div>

      {/* Description */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="description">
          Details <span className={styles.required}>*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          minLength={10}
          rows={5}
          placeholder="Describe your idea or issue in detail..."
          className={styles.textarea}
        />
        <p className={styles.hint}>
          Include as much detail as possible to help us understand
        </p>
      </div>

      {/* Board */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="boardId">
          Board <span className={styles.required}>*</span>
        </label>
        <select id="boardId" name="boardId" className={styles.select}>
          {boards.map((board) => (
            <option key={board.id} value={board.id}>
              {board.name}
            </option>
          ))}
        </select>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <SubmitButton />
      </div>
    </form>
  );
}
