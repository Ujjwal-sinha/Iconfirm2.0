"use server";

import { auth } from "@/auth";
import { db } from "@/src/prisma/db";
import { formatPaperId } from "@/lib/idgen";
import { sendSubmissionConfirmation } from "@/lib/emails/submissionConfirmation";
import { redirect } from "next/navigation";

export type PaperState = {
  error?: string;
  success?: boolean;
  paperId?: string;
};

/** Atomically increments the PaperCounter and returns the next sequence number. */
async function getNextPaperSeq(): Promise<number> {
  // Use raw SQL for atomic upsert + increment
  const result = await db.query(
    db.raw.sql`
      INSERT INTO "PaperCounter" (id, value) VALUES (1, 1)
      ON CONFLICT (id) DO UPDATE SET value = "PaperCounter".value + 1
      RETURNING value
    `.returnsRow({ value: "pg/int4@1" }).build()
  );
  return (result[0] as { value: number } | undefined)?.value ?? 1;
}

export async function submitAbstractAction(
  _prevState: PaperState,
  formData: FormData
): Promise<PaperState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to submit an abstract." };
  }

  const title = (formData.get("title") as string)?.trim();
  const abstractText = (formData.get("abstractText") as string)?.trim();
  const theme = (formData.get("theme") as string)?.trim();
  const keywords = (formData.get("keywords") as string)?.trim();

  // Validation
  if (!title || !abstractText || !theme) {
    return { error: "Title, abstract, and theme are required." };
  }
  if (abstractText.length < 150) {
    return { error: "Abstract must be at least 150 characters." };
  }
  if (abstractText.length > 3000) {
    return { error: "Abstract cannot exceed 3,000 characters." };
  }

  // Find participant for this user
  const participant = await db.orm.public.Participant.where({
    userId: session.user.id,
  }).first();

  if (!participant) {
    return { error: "Participant record not found. Please contact support." };
  }

  // Generate Paper ID
  const seq = await getNextPaperSeq();
  const paperId = formatPaperId(seq);

  try {
    await db.orm.public.Paper.create({
      paperId,
      participantId: participant.id,
      title,
      abstractText,
      theme,
      keywords: keywords || null,
      status: "SUBMITTED",
    });
  } catch (err) {
    console.error("Abstract submission error:", err);
    return { error: "Submission failed. Please try again." };
  }

  const user = await db.orm.public.User.where({ id: session.user.id }).first();
  if (user?.email) {
    await sendSubmissionConfirmation({
      to: user.email,
      name: user.name,
      conferenceId: participant.conferenceId,
      paperId,
      title,
      theme,
    });
  }

  redirect("/portal/dashboard?submitted=1");
}
