# Middleware & Permission Helper Usage Guide

This document explains how to use role and permission helpers in both backend (tRPC) and frontend (React/Next.js) for global roles, team roles, and team permissions. It also covers the difference between `useTeamPermissions` and `useMultiTeamPermissions` hooks.

---

## 1. Global Role

### Backend (tRPC)
Restrict an endpoint to specific global roles (e.g., only ADMIN):
```js
import { protectedProcedure, requireRole } from "@/server/api/trpc";

export const exampleRouter = createTRPCRouter({
  adminOnly: protectedProcedure
    .use(requireRole(["ADMIN"]))
    .query(async ({ ctx }) => {
      // Only ADMIN can access
      return { message: "Hello Admin!" };
    }),
});
```

### Frontend (React/Next.js)
Check the user's global role from the session:
```js
import { useGlobalRole } from "@/hooks/use-permissions";
const { role, isLoading } = useGlobalRole();
if (role === "ADMIN") {
  // Show admin-only feature
}
```

---

## 2. Team Role (User's Role in a Team)

### Backend (tRPC)
Check a user's role in a team manually (e.g., only OWNER/ADMIN can access):
```js
const team = await ctx.db.team.findUnique({
  where: { id: teamId },
  include: { members: true },
});
const me = team.members.find((m) => m.userId === ctx.session.user.id);
if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
  throw new TRPCError({ code: "FORBIDDEN" });
}
```

### Frontend (React/Next.js)
Get the user's role in a team from the `getTeamDetail` endpoint:
```js
import { api } from "@/trpc/react";
const { data, isLoading } = api.managementTeam.getTeamDetail.useQuery({ teamId });
const myRole = data?.members.find(m => m.userId === session?.user?.id)?.role;
if (myRole === "OWNER") {
  // Show owner-only feature
}
```

---

## 3. Team Permission (User's Permission in a Team)

### Backend (tRPC)
Use the `requirePermission` middleware:
```js
import { protectedProcedure, requirePermission } from "@/server/api/trpc";

export const exampleRouter = createTRPCRouter({
  editProduct: protectedProcedure
    .use(requirePermission({ teamId, permissionKey: "EDIT_PRODUCT" }))
    .mutation(async ({ ctx, input }) => {
      // Only users with EDIT_PRODUCT permission on this team can access
    }),
});
```

### Frontend (React/Next.js)
Use the `useTeamPermissions` custom hook:
```js
import { useTeamPermissions } from "@/hooks/use-permissions";
const { hasPermission, isLoading } = useTeamPermissions(teamId);
if (hasPermission("EDIT_PRODUCT")) {
  // Show edit button
}
```

### Multi-team (Frontend)
Use this hook if a user can be a member of multiple teams and you want to check permissions across several teams in parallel.
```js
import { useMultiTeamPermissions } from "@/hooks/use-permissions";
const { hasPermission, teamPermissions, isLoading } = useMultiTeamPermissions([teamId1, teamId2]);

// Check permission for a specific team
if (hasPermission(teamId1, "EDIT_PRODUCT")) {
  // Show edit for teamId1
}

// `teamPermissions` is a mapping: { [teamId]: Permission[] }
// Useful for rendering permission lists per team
Object.entries(teamPermissions).forEach(([teamId, perms]) => {
  // perms: array of { key, granted, ... }
});
```
**When to use:**
- If users can switch between teams (e.g., team dropdown)
- If you want to render permission lists for multiple teams at once (e.g., admin panel, overview)

---

## FAQ: Difference Between useTeamPermissions and useMultiTeamPermissions

### useTeamPermissions
- **Purpose:** Fetch and check a user's permissions for a single team.
- **Parameter:** `teamId` (string)
- **Returns:**
  - `permissions`: Array of permissions for the team
  - `hasPermission(key)`: Helper to check a specific permission
  - `isLoading`, `error`
- **Example:**
  ```js
  const { hasPermission } = useTeamPermissions(teamId);
  if (hasPermission("EDIT_PRODUCT")) { /* ... */ }
  ```
- **When to use:**
  - When your app only needs to check/manage permissions for **one team at a time**.

### useMultiTeamPermissions
- **Purpose:** Fetch and check a user's permissions across multiple teams in parallel.
- **Parameter:** `teamIds` (array of string)
- **Returns:**
  - `teamPermissions`: Mapping `{ [teamId]: Permission[] }`
  - `hasPermission(teamId, key)`: Helper to check a specific permission for a team
  - `isLoading`, `error`
- **Example:**
  ```js
  const { hasPermission, teamPermissions } = useMultiTeamPermissions([teamId1, teamId2]);
  if (hasPermission(teamId1, "EDIT_PRODUCT")) { /* ... */ }
  Object.entries(teamPermissions).forEach(([teamId, perms]) => { /* ... */ });
  ```
- **When to use:**
  - When users can be members of **multiple teams** and you need to check/manage permissions for several teams at once (e.g., admin panel, overview, team switcher).

---

**Note:**
- Always enforce permissions in the backend! Frontend checks are for UX/visibility only.
- Use the appropriate helper for your use case: global role, team role, or team permission. 