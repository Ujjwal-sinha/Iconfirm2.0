"use server";

import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { db } from "@/src/prisma/db";
import { PAPER_STATUSES, type PaperStatus } from "@/lib/paperStatus";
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
  const session = await assertStaff();
  if (!session) return { error: "Unauthorized." };

  const paperId = String(formData.get("paperId") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim() as PaperStatus;
  const adminNotes = String(formData.get("adminNotes") ?? "").trim();

  if (!paperId) return { error: "Missing paper id." };
  if (!PAPER_STATUSES.includes(status)) {
    return { error: "Invalid status." };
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

  return { success: `Paper ${paperId} → ${status}` };
}

export async function createSubadminAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const session = await assertFullAdmin();
  if (!session) return { error: "Only full admins can create subadmins." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const affiliation = String(formData.get("affiliation") ?? "").trim();

  if (!name || !email || !password) {
    return { error: "Name, email, and password are required." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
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
  revalidatePath("/admin");
  return { success: `Subadmin created: ${email}` };
}
