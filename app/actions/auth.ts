"use server";

import bcrypt from "bcryptjs";
import { signIn, signOut } from "@/auth";
import { db } from "@/src/prisma/db";
import { withBase } from "@/lib/basePath";
import { generateConferenceId } from "@/lib/idgen";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";

export type SignupState = {
  error?: string;
  success?: boolean;
};

export async function signupAction(
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> {
  const name = formData.get("name") as string;
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = formData.get("password") as string;
  const affiliation = formData.get("affiliation") as string;
  const phone = formData.get("phone") as string;

  // --- Basic validation ---
  if (!name || !email || !password) {
    return { error: "Name, email, and password are required." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  // --- Check uniqueness ---
  const existing = await db.query(
    db.raw.sql`
      SELECT "id"
      FROM "User"
      WHERE lower("email") = ${email}
      LIMIT 1
    `
      .returnsRow({ id: "pg/text@1" })
      .build()
  );
  if (existing[0]) {
    return { error: "An account with this email already exists." };
  }

  // --- Create user + participant (Conference ID) atomically ---
  const passwordHash = await bcrypt.hash(password, 12);
  const conferenceId = generateConferenceId();

  try {
    // 1. Create user
    const user = await db.orm.public.User.create({
      email,
      passwordHash,
      name,
      phone: phone || null,
      affiliation: affiliation || null,
      role: "AUTHOR",
    });

    // 2. Create participant with Conference ID (linked to user)
    await db.orm.public.Participant.create({
      conferenceId,
      userId: user.id,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return { error: "Account creation failed. Please try again." };
  }

  // 3. Auto-login
  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: withBase("/portal/dashboard"),
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Account created but auto-login failed. Please log in." };
    }
    // signIn redirects on success — let it bubble
    throw err;
  }

  return { success: true };
}

export async function loginAction(
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: withBase("/portal/dashboard"),
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw err;
  }

  return { success: true };
}

export async function logoutAction() {
  await signOut({ redirectTo: withBase("/") });
}

export type ResetState = {
  error?: string;
  email?: string;
  success?: boolean;
};

export async function findAccountForResetAction(
  _prev: ResetState,
  formData: FormData
): Promise<ResetState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  const rows = await db.query(
    db.raw.sql`
      SELECT "email"
      FROM "User"
      WHERE lower("email") = ${email}
      LIMIT 1
    `
      .returnsRow({ email: "pg/text@1" })
      .build()
  );

  if (!rows[0]) {
    return { error: "No account exists with this email." };
  }

  return { email: rows[0].email };
}

export async function resetPasswordAction(
  _prev: ResetState,
  formData: FormData
): Promise<ResetState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters.", email };
  }
  if (password !== confirm) {
    return { error: "Passwords do not match.", email };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const rows = await db.query(
      db.raw.sql`
        UPDATE "User"
        SET "passwordHash" = ${passwordHash}, "updatedAt" = NOW()
        WHERE lower("email") = ${email}
        RETURNING "email"
      `
        .returnsRow({ email: "pg/text@1" })
        .build()
    );
    if (!rows[0]) {
      return { error: "No account exists with this email." };
    }
  } catch (err) {
    console.error("resetPasswordAction:", err);
    return { error: "Could not update the password. Please try again.", email };
  }

  return { success: true, email };
}
