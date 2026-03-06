import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { createAuthClient } from "better-auth/react";
import { betterAuth } from "better-auth";
import { prisma } from "./prisma";

const APP_URL = process.env.BETTER_AUTH_URL || "http://localhost:3000";

function createPasswordResetUrl(baseURL: string, token: string) {
  const resetUrl = new URL("/reset-password", baseURL);
  resetUrl.searchParams.set("token", token);

  return resetUrl.toString();
}

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseUrl: APP_URL,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    sendResetPassword: async ({ user, token }, request) => {
      const origin = request?.headers.get("origin") || APP_URL;
      const resetUrl = createPasswordResetUrl(origin, token);

      console.log(`Password reset requested for ${user.email}: ${resetUrl}`);
    },
  },
  plugins: [nextCookies()],
});

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  plugins: [nextCookies()],
  basePath: "/api/auth",
});
