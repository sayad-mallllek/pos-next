import { requireSessionFromHeaders } from "@/lib/auth/guards";
import Elysia, { status } from "elysia";

const authGuard = new Elysia({ name: "auth-guard" }).derive(
  { as: "global" },
  async ({ request }) => {
    const session = await requireSessionFromHeaders(request.headers);

    if (!session) {
      return {
        session: null,
        user: null,
      };
    }

    return {
      session: session.session,
      user: session.user,
    };
  }
);

export const productsApi = new Elysia({ prefix: "/products" })
  .use(authGuard)
  .onBeforeHandle(({ session }) => {
    if (!session) {
      return status(401, {
        error: "UNAUTHORIZED",
        message: "You must be authenticated to access products.",
      });
    }
  });

productsApi.get("/", ({ user }) => {
  return {
    message: "List of products",
    authenticatedAs: user?.email,
  };
});

productsApi.get("/:id", ({ params, user }) => {
  return {
    message: `Product with ID: ${params.id}`,
    authenticatedAs: user?.email,
  };
});

productsApi.post("/", ({ body, user }) => {
  return {
    message: "Product created",
    authenticatedAs: user?.email,
    product: body,
  };
});

export type ProductsApiType = typeof productsApi;
