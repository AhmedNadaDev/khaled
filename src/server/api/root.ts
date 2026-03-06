import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { authRouter } from "./routers/auth";
import { ServicePlanRouter } from "./routers/serviceplan";
import { ServiceRouter } from "./routers/service";
import { subscriptionRouter } from "./routers/subscribe";
import { invoiceRouter } from "./routers/invoice";
import { apiKeyRouter } from "./routers/licenseKey";
import { supportTicketRouter } from "./routers/supportTicket";
import { brandRouter } from "./routers/brand";
import { managementTeamRouter } from "./routers/managementTeam";
import { usersRouter } from "./routers/users";
import { ssoRouter } from "./routers/sso";
import { securityRouter } from "./routers/security";
import { BillingRouter } from "./routers/billing";
import { adminRouter } from "./routers/admin";
import { PlatformRouter } from "./routers/platform";
import { notificationRouter } from "./routers/notification";
import { dashboardRouter } from "./routers/dashboard";
import { productsRouter } from "./routers/products";
import { customersRouter } from "./routers/customers";
import { reportsRouter } from "./routers/reports";
import { sdkRouter } from "./routers/sdk";
import { analyticsRouter } from "./routers/analytics";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  auth: authRouter,
  service : ServiceRouter,
  service_plan : ServicePlanRouter,
  subscription: subscriptionRouter,
  invoice: invoiceRouter,
  licenseKey : apiKeyRouter,
  support_ticket: supportTicketRouter,
  brand: brandRouter,
  team: managementTeamRouter,
  management_team: managementTeamRouter,
  users: usersRouter,
  sso: ssoRouter,
  security: securityRouter,
  billing: BillingRouter,
  admin: adminRouter,
  platform: PlatformRouter,
  notification: notificationRouter,
  dashboard: dashboardRouter,
  products: productsRouter,
  customers: customersRouter,
  reports: reportsRouter,
  sdk: sdkRouter,
  analytics: analyticsRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
