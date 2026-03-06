import { auth } from "@/lib/better-auth";

const DEFAULT_LOGIN_PATH = "/login";
const DEFAULT_APP_PATH = "/dashboard";

export type RequestLikeHeaders = Headers | Record<string, string>;

function withSafeRedirectTarget(pathname: string, search: string) {
  const target = `${pathname}${search}`;

  if (!target.startsWith("/")) {
    return DEFAULT_APP_PATH;
  }

  return target;
}

export async function getSessionFromHeaders(headers: RequestLikeHeaders) {
  return auth.api.getSession({ headers });
}

export async function requireSessionFromHeaders(headers: RequestLikeHeaders) {
  const session = await getSessionFromHeaders(headers);

  if (!session) {
    return null;
  }

  return session;
}

export function buildLoginRedirectUrl(pathname: string, search: string) {
  const redirectTo = withSafeRedirectTarget(pathname, search);
  const params = new URLSearchParams({ redirectTo });

  return `${DEFAULT_LOGIN_PATH}?${params.toString()}`;
}
