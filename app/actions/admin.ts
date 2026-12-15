"use server";

import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { db } from "@/src/prisma/db";
import { PAPER_STATUSES, type PaperStatus } from "@/lib/paperStatus";
import {
  sendPaperRejected,
  sendPaperShortlisted,
} from "@/lib/emails/paperDecision";
import { revalidatePath } from "next/cache";

export type AdminActionState = {
  error?: string;
  success?: string;
};

async function assertStaff() {
  const session = await auth();
  if (
    !session?.user?.id ||
    (session.user.role !== "ADMIN" && session.user.role !== "SUBADMIN")
  ) {
    return null;
  }
  return session;
}

async function assertScreening() {
  const session = await auth();
  const role = session?.user?.role;
  if (
    !session?.user?.id ||
    (role !== "ADMIN" && role !== "SUBADMIN" && role !== "REVIEWER")
  ) {
    return null;
  }
  return session;
}

async function notifyAuthorOfScreening(paperId: string, status: string) {
  if (status !== "UNDER_REVIEW" && status !== "REJECTED") return null;

  const rows = await db.query(
    db.raw.sql`
      SELECT
        p."paperId",
        p."title",
        p."theme",
        COALESCE(p."adminNotes", '') AS "adminNotes",
        pt."conferenceId",
        u."name" AS "authorName",
        u."email" AS "authorEmail"
      FROM "Paper" p
      JOIN "Participant" pt ON pt."id" = p."participantId"
      JOIN "User" u ON u."id" = pt."userId"
      WHERE p."paperId" = ${paperId}
      LIMIT 1
    `
      .returnsRow({
        paperId: "pg/text@1",
        title: "pg/text@1",
        theme: "pg/text@1",
        adminNotes: "pg/text@1",
        conferenceId: "pg/text@1",
        authorName: "pg/text@1",
        authorEmail: "pg/text@1",
      })
      .build()
  );
  const paper = rows[0];
  if (!paper?.authorEmail) {
    return { status: "skipped" as const, error: "Author email was not found.", to: "" };
  }

  const payload = {
    to: paper.authorEmail,
    name: paper.authorName,
    conferenceId: paper.conferenceId,
    paperId: paper.paperId,
    title: paper.title,
    theme: paper.theme,
    note: paper.adminNotes || undefined,
  };

  return status === "REJECTED"
    ? sendPaperRejected(payload)
    : sendPaperShortlisted(payload);
}

function decisionMessage(
  paperId: string,
  status: string,
  email: { status: string; error?: string; to?: string } | null
) {
  const label =
    status === "UNDER_REVIEW"
      ? "shortlisted"
      : status === "REJECTED"
        ? "rejected"
        : status;
  const base = `${paperId} ${label}`;
  if (!email) return base;
  if (email.status === "sent") {
    return `${base}. Email sent to ${email.to}.`;
  }
  return `${base}. Email to the author was not sent${email.error ? `: ${email.error}` : "."}`;
}

async function assertFullAdmin() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return null;
  }
  return session;
}

export async function updatePaperStatusAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const session = await assertScreening();
  if (!session) return { error: "Unauthorized." };

  const paperId = String(formData.get("paperId") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim() as PaperStatus;
  const adminNotes = String(formData.get("adminNotes") ?? "").trim();

  if (!paperId) return { error: "Missing paper id." };
  if (!PAPER_STATUSES.includes(status)) {
    return { error: "Invalid status." };
  }
  if (
    session.user.role === "REVIEWER" &&
    status !== "UNDER_REVIEW" &&
    status !== "REJECTED"
  ) {
    return { error: "Team members can only shortlist or reject a paper." };
  }

  try {
    const notesValue = adminNotes.length > 0 ? adminNotes : "";
    const result = await db.query(
      db.raw.sql`
        UPDATE "Paper"
        SET
          "status" = ${status},
          "adminNotes" = NULLIF(${notesValue}, ''),
          "updatedAt" = NOW()
        WHERE "paperId" = ${paperId}
        RETURNING "paperId"
      `
        .returnsRow({ paperId: "pg/text@1" })
        .build()
    );
    if (!result[0]) return { error: "Paper not found." };
  } catch (err) {
    console.error("updatePaperStatusAction:", err);
    return { error: "Failed to update paper status." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/papers");
  revalidatePath(`/admin/papers/${paperId}`);
  revalidatePath("/portal/dashboard");

  const email = await notifyAuthorOfScreening(paperId, status);
  return { success: decisionMessage(paperId, status, email) };
}

export async function createSubadminAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const session = await assertFullAdmin();
  if (!session) return { error: "Only full admins can create subadmins." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const affiliation = String(formData.get("affiliation") ?? "").trim();
  // Fixed staff password — not choosable in the form
  const password = process.env.ADMIN_PASSWORD || "Lava_27@1234";

  if (!name || !email) {
    return { error: "Name and email are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  const existing = await db.orm.public.User.where({ email }).first();
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    await db.orm.public.User.create({
      email,
      passwordHash,
      name,
      affiliation: affiliation || null,
      role: "SUBADMIN",
    });
  } catch (err) {
    console.error("createSubadminAction:", err);
    return { error: "Failed to create subadmin." };
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin/subadmins");
  revalidatePath("/admin");
  return { success: `Subadmin created: ${email}` };
}

function nameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "Team member";
  const words = local.replace(/[._-]+/g, " ").trim();
  if (!words) return "Team member";
  return words.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function parseTeamEntries(raw: string, singleName: string) {
  const lines = raw
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean);
  const seen = new Set<string>();
  const entries: { name: string; email: string }[] = [];

  const push = (email: string, name: string) => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || seen.has(normalized)) return;
    seen.add(normalized);
    entries.push({
      name: name.trim() || nameFromEmail(normalized),
      email: normalized,
    });
  };

  for (const line of lines) {
    const angled = line.match(/^(.+?)\s*<([^>]+)>$/);
    if (angled) {
      push(angled[2], angled[1]);
      continue;
    }

    const named = line.match(/^([^,@]+),\s*([^\s,;]+@[^\s,;]+)$/);
    if (named && !named[1].includes("@")) {
      push(named[2], named[1]);
      continue;
    }

    for (const piece of line.split(/[,;]+/)) {
      push(piece, lines.length === 1 && !line.includes(",") && !line.includes(";") ? singleName : "");
    }
  }

  if (entries.length === 1 && singleName) {
    entries[0].name = singleName;
  }

  return entries;
}

export async function createTeamMemberAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const session = await assertFullAdmin();
  if (!session) return { error: "Only full admins can add team members." };

  const singleName = String(formData.get("name") ?? "").trim();
  const rawEmails = String(formData.get("emails") ?? formData.get("email") ?? "");
  const affiliation = String(formData.get("affiliation") ?? "").trim();
  const password = process.env.ADMIN_PASSWORD || "Lava_27@1234";
  const entries = parseTeamEntries(rawEmails, singleName);

  if (entries.length === 0) {
    return { error: "Add at least one email address." };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const invalid = entries.filter((entry) => !emailPattern.test(entry.email));
  if (invalid.length > 0) {
    return {
      error: `These are not valid emails: ${invalid.map((entry) => entry.email).join(", ")}`,
    };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const added: string[] = [];
  const skipped: string[] = [];

  for (const entry of entries) {
    const existing = await db.orm.public.User.where({ email: entry.email }).first();
    if (existing) {
      skipped.push(`${entry.email} already has an account`);
      continue;
    }
    try {
      await db.orm.public.User.create({
        email: entry.email,
        passwordHash,
        name: entry.name,
        affiliation: affiliation || null,
        role: "REVIEWER",
      });
      added.push(entry.email);
    } catch (err) {
      console.error("createTeamMemberAction:", err);
      skipped.push(`${entry.email} could not be added`);
    }
  }

  revalidatePath("/admin/team");
  revalidatePath("/admin/users");
  revalidatePath("/admin");

  if (added.length === 0) {
    return { error: skipped.join(". ") || "No team members were added." };
  }

  const success = `Added ${added.length} team email${added.length === 1 ? "" : "s"}: ${added.join(", ")}. They can sign in and shortlist or reject papers.`;
  return {
    success: skipped.length > 0 ? `${success} Skipped: ${skipped.join("; ")}.` : success,
  };
}

export async function screenPaperAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const session = await assertScreening();
  if (!session) return { error: "Unauthorized." };

  const paperId = String(formData.get("paperId") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  if (!paperId) return { error: "Missing paper id." };
  if (status !== "UNDER_REVIEW" && status !== "REJECTED") {
    return { error: "Choose shortlist or reject." };
  }

  try {
    const result = await db.query(
      db.raw.sql`
        UPDATE "Paper"
        SET "status" = ${status}, "updatedAt" = NOW()
        WHERE "paperId" = ${paperId}
        RETURNING "paperId"
      `
        .returnsRow({ paperId: "pg/text@1" })
        .build()
    );
    if (!result[0]) return { error: "Paper not found." };
  } catch (err) {
    console.error("screenPaperAction:", err);
    return { error: "Failed to update paper." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/papers");
  revalidatePath(`/admin/papers/${paperId}`);
  revalidatePath("/portal/dashboard");

  const email = await notifyAuthorOfScreening(paperId, status);
  return { success: decisionMessage(paperId, status, email) };
}
