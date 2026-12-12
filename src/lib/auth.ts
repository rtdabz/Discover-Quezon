import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import type { UserRole } from "@/types/content";

const loginAliases = new Map<string, { email: string; role: UserRole }>([
  ["admin", {
    email: process.env.SEED_ADMIN_EMAIL ?? "admin@discoverquezon.local",
    role: "ADMINISTRATOR",
  }],
  ["editor", {
    email: process.env.SEED_EDITOR_EMAIL ?? "editor@discoverquezon.local",
    role: "EDITOR",
  }],
]);

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.union([z.enum(["admin", "editor"]), z.email()])),
  password: z.string().min(8),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      name: "CMS Credentials",
      credentials: {
        email: { label: "Username or email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(rawCredentials) {
        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (!parsed.success) return null;

        if (!process.env.DATABASE_URL) {
          return null;
        }

        try {
          const alias = loginAliases.get(parsed.data.email);
          const user = await prisma.user.findUnique({
            where: { email: alias?.email ?? parsed.data.email },
          });

          if (!user?.isActive || (alias && user.role !== alias.role)) {
            return null;
          }

          const passwordMatches = await bcrypt.compare(
            parsed.data.password,
            user.passwordHash
          );

          if (!passwordMatches) {
            return null;
          }

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role as UserRole,
          };
        } catch (error) {
          console.error("Auth.js credential lookup failed:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user && "role" in user) {
        token.role = user.role as UserRole;
        token.userId = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = (token.userId as string) ?? "";
        session.user.role = (token.role as UserRole) ?? "EDITOR";
      }
      return session;
    },
  },
});
