import "server-only";

import { auth } from "@/lib/better-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DEFAULT_LOGIN_PATH = "/login";
const DEFAULT_APP_PATH = "/dashboard";

export async function getSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireSession() {
  const session = await getSession();

  if (!session) {
    redirect(DEFAULT_LOGIN_PATH);
  }

  return session;
}

export async function redirectIfAuthenticated() {
  const session = await getSession();

  if (session) {
    redirect(DEFAULT_APP_PATH);
  }
}
