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
  const email = formData.get("email") as string;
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
  const existing = await db.orm.public.User.where({ email }).first();
  if (existing) {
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
  const email = formData.get("email") as string;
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
