"use client";

// ─── Server Action + useFormStatus ───────────────────────────────────────────
// Next.js Concept: We use .bind(null, feedbackId) to pre-fill the feedbackId
// argument into the server action BEFORE the form submits.
// useFormStatus() gives us the pending state of the parent form
// without any manual useState needed.

import { useRef } from "react";
import { useFormStatus } from "react-dom";
import { addComment } from "@/lib/actions";
import styles from "./CommentForm.module.css";

// ─── Submit Button ────────────────────────────────────────────────────────────
// Must be a SEPARATE component to use useFormStatus()
// useFormStatus() only works inside a component that is a CHILD of the <form>
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={styles.submitBtn}>
      {pending ? "Posting..." : "Post Comment"}
    </button>
  );
}

export function CommentForm({ feedbackId }: { feedbackId: string }) {
  const ref = useRef<HTMLFormElement>(null);

  // .bind() pre-fills feedbackId as the first argument to addComment
  const action = addComment.bind(null, feedbackId);

  return (
    <form
      ref={ref}
      action={async (formData) => {
        await action(formData);
        ref.current?.reset(); // ← clear textarea after successful submit
      }}
      className={styles.form}
    >
      <textarea
        name="body"
        required
        rows={3}
        placeholder="Write a comment..."
        className={styles.textarea}
      />
      <div className={styles.formFooter}>
        <SubmitButton />
      </div>
    </form>
  );
}
