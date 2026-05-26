import type { NextAuthConfig } from "next-auth";

// Edge-safe config used by middleware. Do NOT import anything that touches
// node:fs, node:sqlite, bcrypt, or other Node-only modules from here.
export const authConfig: NextAuthConfig = {
  pages: { signIn: "/admin/login" },
  trustHost: true,
  providers: [], // populated in lib/auth.ts (Node runtime)
  callbacks: {
    async authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
        return !!auth?.user;
      }
      return true;
    },
  },
};
