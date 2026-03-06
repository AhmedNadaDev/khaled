import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

// Fungsi utilitas untuk simpan audit log
async function logAudit({ ctx, teamId, action, description }) {
  try {
    await ctx.db.auditLog.create({
      data: {
        userId: ctx.session.user.id,
        teamId,
        action,
        description,
        ipAddress: "127.0.0.1", // Dalam real app, ambil dari request
        userAgent: "WebApp",
      },
    });
  } catch (e) { /* ignore error */ }
}

export const managementTeamRouter = createTRPCRouter({
  // Get teams by brand (admin use) - Updated to get teams by user who owns the brand
  getTeamsByBrand: protectedProcedure
    .input(z.object({ brandId: z.string() }))
    .query(async ({ ctx, input }) => {
      // First get the brand to find the user who owns it
      const brand = await ctx.db.brand.findUnique({
        where: { id: input.brandId },
        select: { userId: true }
      });

      if (!brand) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
      }

      // Get all teams where this user is a member
      const teams = await ctx.db.team.findMany({
        where: {
          members: {
            some: {
              userId: brand.userId,
              isActive: true
            }
          }
        },
        include: {
          members: {
            include: { user: true },
          },
          subscriptions: {
            include: {
              plan: true,
            },
          },
        },
      });
      
      return teams.map((team) => ({
        id: team.id,
        name: team.name,
        slug: team.slug,
        description: team.description,
        isActive: team.isActive,
        maxMembers: team.maxMembers,
        members: team.members,
        subscriptions: team.subscriptions,
        createdAt: team.createdAt,
        updatedAt: team.updatedAt,
      }));
    }),

  // Get all teams for current user with their role in each team
  getTeams: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const teams = await ctx.db.team.findMany({
      where: {
        members: {
          some: { userId },
        },
      },
      include: {
        members: {
          include: { user: true },
        },
      },
    });
    
    return teams.map((team) => {
      // Find current user's role in this team
      const currentUserMember = team.members.find(member => member.userId === userId);
      
      return {
        id: team.id,
        name: team.name,
        description: team.description,
        membersCount: team.members.length,
        role: currentUserMember?.role, // Add user's role in this team
        createdAt: team.createdAt,
      };
    });
  }),

  // Get all teams (admin only)
  getAllTeams: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session?.user?.role !== "ADMIN") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    }

    const teams = await ctx.db.team.findMany({
      include: {
        members: {
          include: { user: true },
        },
        brand: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    return teams.map((team) => ({
      id: team.id,
      name: team.name,
      description: team.description,
      brand: team.brand,
      membersCount: team.members.length,
    }));
  }),

  // Create new team
  createTeam: protectedProcedure
    .input(z.object({
      name: z.string().min(2),
      description: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      // Slug sederhana dari nama
      const slug = input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const team = await ctx.db.team.create({
        data: {
          name: input.name,
          slug,
          description: input.description,
          members: {
            create: [{ userId, role: "OWNER" }],
          },
        },
      });
      return team;
    }),

  // Get team detail (members, role, permission) - untuk sidebar (hanya current user)
  getTeamDetail: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      
      // console.log('🔍 getTeamDetail - Input Team ID:', input.teamId, 'User ID:', userId);
      
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: {
          members: { include: { user: true } },
        },
      });
      
      if (!team) {
        // console.log('❌ Team not found:', input.teamId);
        throw new TRPCError({ code: "NOT_FOUND" });
      }
      
      // Cek user adalah member
      const me = team.members.find((m) => m.userId === userId);
      if (!me) {
        // console.log('❌ User not a member of team:', userId);
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      
      // Ambil permissions untuk current user saja
      const userPermissions = await ctx.db.permission.findMany({
        where: { 
          teamId: input.teamId,
          userId: userId 
        },
      });
      
      // console.log('✅ Team found:', team.name, 'ID:', team.id);
      // console.log('🔍 User permissions count:', userPermissions.length);
      // console.log('🔍 User permissions:', userPermissions.map(p => ({ key: p.key, granted: p.granted })));
      
      return {
        ...team,
        members: team.members.map((m) => ({
          userId: m.userId,
          name: m.user.name,
          email: m.user.email,
          role: m.role,
          joinedAt: m.joinedAt,
        })),
        permissions: userPermissions, // Only return permissions for current user
      };
    }),

  // Get team detail for management (all permissions) - untuk modal permission
  getTeamDetailForManagement: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: {
          members: { include: { user: true } },
        },
      });
      
      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }
      
      // Cek user adalah member dan punya permission untuk manage team
      const me = team.members.find((m) => m.userId === userId);
      if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      
      // Ambil semua permissions di team
      const allTeamPermissions = await ctx.db.permission.findMany({
        where: { teamId: input.teamId },
      });
      
      return {
        ...team,
        members: team.members.map((m) => ({
          userId: m.userId,
          name: m.user.name,
          email: m.user.email,
          role: m.role,
          joinedAt: m.joinedAt,
        })),
        permissions: allTeamPermissions, // Return all team permissions for management
      };
    }),

  // Add member to team
  addMember: protectedProcedure
    .input(z.object({ teamId: z.string(), email: z.string().email(), role: z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"]).default("MEMBER") }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      // Cek user adalah OWNER/ADMIN di tim
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === userId);
      if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      // Cari user by email
      const user = await ctx.db.user.findUnique({ where: { email: input.email } });
      if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
      // Cek sudah jadi anggota
      if (team.members.some((m) => m.userId === user.id)) {
        throw new TRPCError({ code: "CONFLICT", message: "User already a member" });
      }
      // Tambahkan ke tim
      await ctx.db.teamUser.create({
        data: {
          teamId: input.teamId,
          userId: user.id,
          role: input.role,
        },
      });
      // Tambahkan default permission sesuai role
      const permissionKeys = await ctx.db.permissionKey.findMany({ where: { roles: { has: input.role } } });
      for (const perm of permissionKeys) {
        await ctx.db.permission.upsert({
          where: {
            teamId_userId_key: {
              teamId: input.teamId,
              userId: user.id,
              key: perm.key,
            },
          },
          update: { granted: true },
          create: {
            teamId: input.teamId,
            userId: user.id,
            key: perm.key,
            granted: true,
          },
        });
      }
      await logAudit({ ctx, teamId: input.teamId, action: "INVITE_MEMBER", description: `Invited ${user.name} as ${input.role}` });
      
      // Create notification for the invited user
      await ctx.db.notification.create({
        data: {
          userId: user.id,
          type: "INFO",
          category: "SYSTEM",
          title: "Team Invitation",
          message: `You have been invited to join team "${team.name}" as ${input.role.toLowerCase()}.`,
        },
      });
      
      return { success: true };
    }),

  // Remove member
  removeMember: protectedProcedure
    .input(z.object({ teamId: z.string(), userId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const currentUserId = ctx.session.user.id;
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === currentUserId);
      if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      // Hapus dari tim
      await ctx.db.teamUser.deleteMany({
        where: { teamId: input.teamId, userId: input.userId },
      });
      // Hapus semua permission
      await ctx.db.permission.deleteMany({
        where: { teamId: input.teamId, userId: input.userId },
      });
      await logAudit({ ctx, teamId: input.teamId, action: "REMOVE_MEMBER", description: `Removed member ${input.userId}` });
      return { success: true };
    }),

  // Update team
  updateTeam: protectedProcedure
    .input(z.object({ teamId: z.string(), name: z.string().optional(), description: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === userId);
      if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      await ctx.db.team.update({
        where: { id: input.teamId },
        data: {
          name: input.name || team.name,
          description: input.description !== undefined ? input.description : team.description,
        },
      });
      await logAudit({ ctx, teamId: input.teamId, action: "UPDATE_TEAM", description: "Updated team information" });
      return { success: true };
    }),

  // Delete team
  deleteTeam: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === userId);
      if (!me || me.role !== "OWNER") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only team owner can delete team" });
      }
      // Hapus semua relasi dulu
      await ctx.db.permission.deleteMany({ where: { teamId: input.teamId } });
      await ctx.db.teamUser.deleteMany({ where: { teamId: input.teamId } });
      await ctx.db.auditLog.deleteMany({ where: { teamId: input.teamId } });
      // Hapus tim
      await ctx.db.team.delete({ where: { id: input.teamId } });
      return { success: true };
    }),

  // Update member permission
  updateMemberPermission: protectedProcedure
    .input(z.object({
      teamId: z.string(),
      userId: z.string(),
      permissions: z.record(z.boolean()),
    }))
    .mutation(async ({ ctx, input }) => {
      const currentUserId = ctx.session.user.id;
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === currentUserId);
      if (!me || (me.role !== "OWNER" && me.role !== "ADMIN")) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      // Update permissions
      console.log('🔍 Updating permissions for user:', input.userId, 'in team:', input.teamId);
      console.log('🔍 Permissions to update:', input.permissions);
      
      for (const [key, granted] of Object.entries(input.permissions)) {
        const result = await ctx.db.permission.upsert({
          where: {
            teamId_userId_key: {
              teamId: input.teamId,
              userId: input.userId,
              key,
            },
          },
          update: { granted },
          create: {
            teamId: input.teamId,
            userId: input.userId,
            key,
            granted,
          },
        });
        console.log(`🔍 Updated permission ${key}: ${granted} for user ${input.userId}`, result);
      }
      await logAudit({ ctx, teamId: input.teamId, action: "UPDATE_PERMISSION", description: `Updated permissions for user ${input.userId}` });
      return { success: true };
    }),

  // Get permission keys
  getPermissionKeys: protectedProcedure
    .input(z.object({ role: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const where = input.role ? { roles: { has: input.role } } : {};
      return ctx.db.permissionKey.findMany({ where });
    }),

  // Get audit logs
  getAuditLogs: protectedProcedure
    .input(z.object({
      teamId: z.string(),
      userId: z.string().optional(),
      action: z.string().optional(),
      limit: z.number().default(50),
    }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const team = await ctx.db.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });
      if (!team) throw new TRPCError({ code: "NOT_FOUND" });
      const me = team.members.find((m) => m.userId === userId);
      if (!me) throw new TRPCError({ code: "FORBIDDEN" });
      const where: any = { teamId: input.teamId };
      if (input.userId) where.userId = input.userId;
      if (input.action) where.action = input.action;
      return ctx.db.auditLog.findMany({
        where,
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        take: input.limit,
      });
    }),
}); 