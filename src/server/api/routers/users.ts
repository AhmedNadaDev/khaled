import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import * as bcrypt from "bcrypt";

export const usersRouter = createTRPCRouter({
  getUsers: protectedProcedure.input(z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    search: z.string().optional(),
    role: z.string().optional(),
  })).query(async ({ input, ctx }) => {
    const { page, limit, search, role } = input;
    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }
    if (role) {
      where.role = role;
    }
    const totalCount = await ctx.db.user.count({ where });
    const users = await ctx.db.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    return {
      users,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    };
  }),
  createUser: protectedProcedure.input(z.object({
    name: z.string().min(1),
    email: z.string().email(),
    role: z.enum(["ADMIN", "BRAND_MANAGER"]),
    password: z.string().min(6),
  })).mutation(async ({ input, ctx }) => {
    const { name, email, role, password } = input;
    const existing = await ctx.db.user.findUnique({ where: { email } });
    if (existing) throw new TRPCError({ code: "CONFLICT", message: "Email already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await ctx.db.user.create({
      data: { name, email, role, password: hashedPassword },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    return user;
  }),
  updateUser: protectedProcedure.input(z.object({
    id: z.string(),
    name: z.string().min(1),
    role: z.enum(["ADMIN", "BRAND_MANAGER"]),
  })).mutation(async ({ input, ctx }) => {
    const { id, name, role } = input;
    const user = await ctx.db.user.update({
      where: { id },
      data: { name, role },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    return user;
  }),
  deleteUser: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ input, ctx }) => {
    await ctx.db.user.delete({ where: { id: input.id } });
    return { success: true };
  }),
}); 