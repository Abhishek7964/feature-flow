"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ─── 1. Create Feedback ───────────────────────────────────────────────────────
export async function createFeedback(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const boardId = formData.get("boardId") as string; // ← NEW

  if (!title?.trim() || !description?.trim()) {
    throw new Error("Title and description are required");
  }

  const feedback = await prisma.feedback.create({
    data: {
      title: title.trim(),
      description: description.trim(),
      boardId: boardId || null, // ← NEW
      authorId: session.user.id,
    },
  });

  revalidatePath("/");
  redirect(`/feedback/${feedback.id}`);
}

// ─── 2. Toggle Vote ───────────────────────────────────────────────────────────
export async function toggleVote(feedbackId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const userId = session.user.id;

  const existingVote = await prisma.vote.findUnique({
    where: { userId_feedbackId: { userId, feedbackId } },
  });

  if (existingVote) {
    await prisma.vote.delete({
      where: { userId_feedbackId: { userId, feedbackId } },
    });
  } else {
    await prisma.vote.create({
      data: { userId, feedbackId },
    });
  }

  revalidatePath("/");
  revalidatePath(`/feedback/${feedbackId}`);
}

// ─── 3. Add Comment ───────────────────────────────────────────────────────────
export async function addComment(feedbackId: string, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const body = formData.get("body") as string;
  if (!body?.trim()) throw new Error("Comment cannot be empty");

  await prisma.comment.create({
    data: {
      body: body.trim(),
      authorId: session.user.id,
      feedbackId,
    },
  });

  revalidatePath(`/feedback/${feedbackId}`);
}

// ─── 4. Update Feedback Status (Admin only) ───────────────────────────────────
export async function updateFeedbackStatus(feedbackId: string, status: string) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") throw new Error("Forbidden");

  await prisma.feedback.update({
    where: { id: feedbackId },
    data: { status },
  });

  revalidatePath("/");
  revalidatePath(`/feedback/${feedbackId}`);
  revalidatePath("/dashboard/feedback");
}

// ─── 5. Delete Feedback (Admin only) ─────────────────────────────────────────
export async function deleteFeedback(feedbackId: string) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") throw new Error("Forbidden");

  await prisma.feedback.delete({ where: { id: feedbackId } });

  revalidatePath("/");
  revalidatePath("/dashboard/feedback");
  redirect("/dashboard/feedback");
}
