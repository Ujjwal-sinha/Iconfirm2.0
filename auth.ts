/**
 * auth.ts — Full NextAuth config (Node.js runtime only).
 *
 * Extends auth.config.ts with the Credentials provider that talks to the DB.
 * Never import this file from middleware.ts — use auth.config.ts there.
 */
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/src/prisma/db";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const rows = await db.query(
          db.raw.sql`
            SELECT "id", "email", "name", "role", "passwordHash"
            FROM "User"
            WHERE lower("email") = ${email}
            LIMIT 1
          `
            .returnsRow({
              id: "pg/text@1",
              email: "pg/text@1",
              name: "pg/text@1",
              role: "pg/text@1",
              passwordHash: "pg/text@1",
            })
            .build()
        );
        const user = rows[0];

        if (!user) return null;

        const passwordMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatch) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
});
