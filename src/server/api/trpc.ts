/**
 * YOU PROBABLY DON'T NEED TO EDIT THIS FILE, UNLESS:
 * 1. You want to modify request context (see Part 1).
 * 2. You want to create a new middleware or type of procedure (see Part 3).
 *
 * TL;DR - This is where all the tRPC server stuff is created and plugged in. The pieces you will
 * need to use are documented accordingly near the end.
 */

import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

import { auth } from "@/server/auth";
import { db } from "@/server/db";

/**
 * 1. CONTEXT
 *
 * This section defines the "contexts" that are available in the backend API.
 *
 * These allow you to access things when processing a request, like the database, the session, etc.
 *
 * This helper generates the "internals" for a tRPC context. The API handler and RSC clients each
 * wrap this and provides the required context.
 *
 * @see https://trpc.io/docs/server/context
 */
export const createTRPCContext = async (opts: { headers: Headers }) => {
  const session = await auth();

  return {
    db,
    session,
    ...opts,
  };
};

/**
 * 2. INITIALIZATION
 *
 * This is where the tRPC API is initialized, connecting the context and transformer. We also parse
 * ZodErrors so that you get typesafety on the frontend if your procedure fails due to validation
 * errors on the backend.
 */
const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

/**
 * Create a server-side caller.
 *
 * @see https://trpc.io/docs/server/server-side-calls
 */
export const createCallerFactory = t.createCallerFactory;

/**
 * 3. ROUTER & PROCEDURE (THE IMPORTANT BIT)
 *
 * These are the pieces you use to build your tRPC API. You should import these a lot in the
 * "/src/server/api/routers" directory.
 */

/**
 * This is how you create new routers and sub-routers in your tRPC API.
 *
 * @see https://trpc.io/docs/router
 */
export const createTRPCRouter = t.router;

/**
 * Middleware for timing procedure execution and adding an artificial delay in development.
 *
 * You can remove this if you don't like it, but it can help catch unwanted waterfalls by simulating
 * network latency that would occur in production but not in local development.
 */
const timingMiddleware = t.middleware(async ({ next, path }) => {
  const start = Date.now();

  if (t._config.isDev) {
    // artificial delay in dev
    const waitMs = Math.floor(Math.random() * 400) + 100;
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }

  const result = await next();

  const end = Date.now();
  console.log(`[TRPC] ${path} took ${end - start}ms to execute`);

  return result;
});

/**
 * Public (unauthenticated) procedure
 *
 * This is the base piece you use to build new queries and mutations on your tRPC API. It does not
 * guarantee that a user querying is authorized, but you can still access user session data if they
 * are logged in.
 */
export const publicProcedure = t.procedure.use(timingMiddleware);

/**
 * Protected (authenticated) procedure
 *
 * If you want a query or mutation to ONLY be accessible to logged in users, use this. It verifies
 * the session is valid and guarantees `ctx.session.user` is not null.
 *
 * @see https://trpc.io/docs/procedures
 */
export const protectedProcedure = t.procedure
  .use(timingMiddleware)
  .use(({ ctx, next }) => {
    if (!ctx.session?.user) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    return next({
      ctx: {
        // infers the `session` as non-nullable
        session: { ...ctx.session, user: ctx.session.user },
      },
    });
  });

// Middleware: cek role user (global, bukan per team)
export function requireRole(roles: string[], options?: { log?: { teamId?: string, action: string, description?: string } }) {
  return t.middleware(async ({ ctx, next, rawInput }) => {
    const userRole = ctx.session?.user?.role;
    if (!userRole || !roles.includes(userRole)) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Insufficient role" });
    }
    // Jika opsi log diaktifkan, catat activity log
    if (options?.log?.teamId && options.log.action) {
      try {
        await ctx.db.auditLog.create({
          data: {
            userId: ctx.session.user.id,
            teamId: options.log.teamId,
            action: options.log.action,
            description: options.log.description || null,
            ipAddress: ctx.session.ip || null,
            userAgent: ctx.session.userAgent || null,
          },
        });
      } catch (e) { /* ignore error */ }
    }
    return next();
  });
}

// Middleware: cek permission user pada team tertentu
export function requirePermission({ teamId, permissionKey, log }: { teamId: string, permissionKey: string, log?: { action: string, description?: string } }) {
  return t.middleware(async ({ ctx, next }) => {
    const userId = ctx.session?.user?.id;
    if (!userId) throw new TRPCError({ code: "UNAUTHORIZED" });
    // Cek permission di tabel permission
    const perm = await ctx.db.permission.findUnique({
      where: {
        teamId_userId_key: {
          teamId,
          userId,
          key: permissionKey,
        },
      },
    });
    if (!perm?.granted) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Insufficient permission" });
    }
    // Jika opsi log diaktifkan, catat activity log
    if (log?.action) {
      try {
        await ctx.db.auditLog.create({
          data: {
            userId,
            teamId,
            action: log.action,
            description: log.description || null,
            ipAddress: ctx.session.ip || null,
            userAgent: ctx.session.userAgent || null,
          },
        });
      } catch (e) { /* ignore error */ }
    }
    return next();
  });
}
