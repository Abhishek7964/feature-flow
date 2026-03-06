import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.comment.deleteMany();
  await prisma.vote.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.board.deleteMany();
  await prisma.user.deleteMany();

  // ─── Create Boards ────────────────────────────────────────
  const featureBoard = await prisma.board.create({
    data: {
      name: "Feature Requests",
      slug: "feature-requests",
      description: "Suggest new features or improvements",
    },
  });

  const bugBoard = await prisma.board.create({
    data: {
      name: "Bug Reports",
      slug: "bug-reports",
      description: "Report bugs or broken functionality",
    },
  });

  const uiBoard = await prisma.board.create({
    data: {
      name: "UI/UX",
      slug: "ui-ux",
      description: "Design and usability improvements",
    },
  });

  // ─── Create Users ─────────────────────────────────────────
  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@feedbackapp.com",
      role: "ADMIN",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    },
  });

  const alice = await prisma.user.create({
    data: {
      name: "Alice Johnson",
      email: "alice@example.com",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=alice",
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: "Bob Smith",
      email: "bob@example.com",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=bob",
    },
  });

  // ─── Create Feedback ──────────────────────────────────────
  const feedback1 = await prisma.feedback.create({
    data: {
      title: "Add dark mode support",
      description:
        "It would be great to have a dark mode option for better usability at night. Many apps support this now and it really helps reduce eye strain during long usage sessions.",
      status: "PLANNED",
      category: "UI/UX",
      boardId: uiBoard.id,
      authorId: alice.id,
    },
  });

  const feedback2 = await prisma.feedback.create({
    data: {
      title: "Export feedback as CSV",
      description:
        "Allow admins to export all feedback data as a CSV file for analysis in external tools like Excel or Google Sheets.",
      status: "UNDER_REVIEW",
      category: "Feature",
      boardId: featureBoard.id,
      authorId: bob.id,
    },
  });

  const feedback3 = await prisma.feedback.create({
    data: {
      title: "Email notifications for status updates",
      description:
        "Notify users via email when the status of their submitted feedback changes. This keeps users informed and engaged.",
      status: "OPEN",
      category: "Feature",
      boardId: featureBoard.id,
      authorId: alice.id,
    },
  });

  const feedback4 = await prisma.feedback.create({
    data: {
      title: "Mobile responsive design improvements",
      description:
        "The current layout breaks on smaller screens. We need a proper mobile-first redesign for key pages.",
      status: "IN_PROGRESS",
      category: "Bug",
      boardId: bugBoard.id,
      authorId: bob.id,
    },
  });

  const feedback5 = await prisma.feedback.create({
    data: {
      title: "Keyboard shortcuts for power users",
      description:
        "Add keyboard shortcuts to navigate between feedback items, vote, and comment without using the mouse.",
      status: "OPEN",
      category: "UI/UX",
      boardId: uiBoard.id,
      authorId: alice.id,
    },
  });

  const feedback6 = await prisma.feedback.create({
    data: {
      title: "Fix login button on Safari",
      description:
        "The login button is not clickable on Safari browser version 16+. This is a critical bug affecting many users.",
      status: "IN_PROGRESS",
      category: "Bug",
      boardId: bugBoard.id,
      authorId: bob.id,
    },
  });

  // ─── Add Votes ────────────────────────────────────────────
  await prisma.vote.createMany({
    data: [
      { userId: alice.id, feedbackId: feedback2.id },
      { userId: bob.id, feedbackId: feedback1.id },
      { userId: admin.id, feedbackId: feedback1.id },
      { userId: admin.id, feedbackId: feedback3.id },
      { userId: bob.id, feedbackId: feedback3.id },
      { userId: alice.id, feedbackId: feedback4.id },
      { userId: admin.id, feedbackId: feedback5.id },
      { userId: bob.id, feedbackId: feedback6.id },
    ],
  });

  // ─── Add Comments ─────────────────────────────────────────
  await prisma.comment.createMany({
    data: [
      {
        body: "This would be super useful! I've been wanting this feature for a while.",
        authorId: bob.id,
        feedbackId: feedback1.id,
      },
      {
        body: "Agreed! Dark mode is a must-have in 2024.",
        authorId: admin.id,
        feedbackId: feedback1.id,
      },
      {
        body: "We already have this on our roadmap. Should be available next quarter.",
        authorId: admin.id,
        feedbackId: feedback2.id,
      },
      {
        body: "Would love this! It's really annoying to keep checking back manually.",
        authorId: alice.id,
        feedbackId: feedback3.id,
      },
      {
        body: "Confirmed bug on Safari 16.4. Please prioritize this fix.",
        authorId: alice.id,
        feedbackId: feedback6.id,
      },
    ],
  });

  console.log("✅ Database seeded successfully!");
  console.log("   - 3 boards");
  console.log("   - 3 users (1 admin, 2 regular)");
  console.log("   - 6 feedback posts");
  console.log("   - 8 votes");
  console.log("   - 5 comments");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
