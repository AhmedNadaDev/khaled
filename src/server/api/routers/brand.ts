import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

export const brandRouter = createTRPCRouter({
  // ADMIN: Get all brands for dropdown selection
  getAllBrands: protectedProcedure.query(async ({ ctx }) => {
    const brands = await ctx.db.brand.findMany({
      where: { 
        isActive: true,
        user: {
          Subscription: {
            some: {
              status: "ACTIVE"
            }
          }
        }
      },
      orderBy: { name: "asc" },
      include: {
        user: { 
          select: { 
            name: true, 
            email: true,
            Subscription: {
              where: { status: "ACTIVE" },
              include: { plan: true }
            }
          } 
        },
      },
    });
    return brands;
  }),

  // ADMIN: Get all brands for management (including those without subscription)
  getAllBrandsForManagement: protectedProcedure.query(async ({ ctx }) => {
    const brands = await ctx.db.brand.findMany({
      where: { 
        isActive: true, // Hanya brand yang aktif
      },
      orderBy: { name: "asc" },
      include: {
        user: { 
          select: { 
            name: true, 
            email: true,
            Subscription: {
              where: { status: "ACTIVE" },
              include: { plan: true }
            }
          } 
        },
      },
    });
    return brands;
  }),

  // ADMIN: Get all brands with paginasi & filter
  getBrands: protectedProcedure.input(z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    search: z.string().optional(),
    status: z.string().optional(),
    plan: z.string().optional(),
  })).query(async ({ input, ctx }) => {
    const { page, limit, search, status, plan } = input;
    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    if (status) where.isActive = status === "active";
    // Filter by plan: join ke subscription/plan jika perlu (dummy, sesuaikan jika ada relasi)
    // if (plan) ...
    const totalCount = await ctx.db.brand.count({ where });
    const brands = await ctx.db.brand.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        user: { select: { name: true, email: true } },
        teams: { include: { members: true } },
      },
    });
    const brandsWithUserCount = brands.map(brand => ({
      ...brand,
      userCount: brand.teams.reduce((sum, team) => sum + team.members.length, 0),
    }));
    const totalUser = await ctx.db.user.count({ where: { role: { not: "ADMIN" } } });
    return {
      brands: brandsWithUserCount,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
      totalUser,
    };
  }),

  // ADMIN: Create brand
  createBrand: protectedProcedure.input(
    z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      website: z.string().optional(),
      logo: z.string().optional(),
      brandColor: z.string().optional(),
      // User info untuk membuat user baru
      userEmail: z.string().email(),
      userName: z.string().min(1),
      userPassword: z.string().min(6),
    })
  ).mutation(async ({ input, ctx }) => {
    try {
      // Cek apakah email sudah ada
      const existingUser = await ctx.db.user.findUnique({ where: { email: input.userEmail } });
      if (existingUser) {
        throw new TRPCError({ 
          code: "BAD_REQUEST", 
          message: "User with this email already exists. Please use a different email." 
        });
      }

      // Cek apakah nama brand sudah ada
      const existingBrandName = await ctx.db.brand.findUnique({ 
        where: { name: input.name } 
      });
      if (existingBrandName) {
        throw new TRPCError({ 
          code: "BAD_REQUEST", 
          message: `A brand with the name "${input.name}" already exists. Please choose a different company name.` 
        });
      }

      const slug = input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      
      // Hash password
      const bcrypt = await import('bcrypt');
      const hashedPassword = await bcrypt.hash(input.userPassword, 10);
      
      // Buat user baru untuk brand
      const newUser = await ctx.db.user.create({
        data: {
          name: input.userName,
          email: input.userEmail,
          password: hashedPassword,
          role: "BRAND_MANAGER",
          emailVerified: new Date(), // Auto verify untuk admin created users
        },
      });
      
      // Buat brand dengan user baru
      const brand = await ctx.db.brand.create({
        data: {
          name: input.name,
          slug,
          description: input.description,
          website: input.website,
          logo: input.logo,
          brandColor: input.brandColor,
          userId: newUser.id,
        },
      });

      // Create default team for this brand (user baru pasti belum punya team)
      try {
        const teamSlug = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-team`;
        
        await ctx.db.team.create({
          data: {
            name: `${input.name} Team`,
            slug: teamSlug,
            description: `Default team for ${input.name}`,
            brandId: brand.id,
            members: {
              create: [
                {
                  userId: newUser.id,
                  role: "OWNER"
                }
              ]
            }
          }
        });
      } catch (teamError) {
        // Log error, but don't fail the brand creation process
        console.error('Failed to create team for brand:', teamError);
      }

      return brand;
    } catch (error) {
      if (error instanceof TRPCError) {
        throw error;
      }
      
      // Handle Prisma unique constraint errors
      if (error instanceof Error && error.message.includes('Unique constraint failed')) {
        if (error.message.includes('name')) {
          throw new TRPCError({ 
            code: "BAD_REQUEST", 
            message: `A brand with the name "${input.name}" already exists. Please choose a different company name.` 
          });
        }
        if (error.message.includes('userId')) {
          throw new TRPCError({ 
            code: "BAD_REQUEST", 
            message: "You already have a brand registered. Each user can only have one brand." 
          });
        }
      }
      
      // Generic error
      throw new TRPCError({ 
        code: "INTERNAL_SERVER_ERROR", 
        message: "Failed to create brand. Please try again." 
      });
    }
  }),

  // ADMIN: Update brand
  updateBrand: protectedProcedure.input(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      description: z.string().optional(),
      website: z.string().optional(),
      logo: z.string().optional(),
      brandColor: z.string().optional(),
      isActive: z.boolean().optional(),
    })
  ).mutation(async ({ input, ctx }) => {
    const { id, ...data } = input;
    const brand = await ctx.db.brand.update({
      where: { id },
      data,
    });
    return brand;
  }),

  // ADMIN: Delete brand
  deleteBrand: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ input, ctx }) => {
    await ctx.db.brand.delete({ where: { id: input.id } });
    return { success: true };
  }),

  // USER: Get my brand (tetap ada)
  getMyBrand: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    return await ctx.db.brand.findUnique({ where: { userId } });
  }),

  exportBrands: protectedProcedure.input(z.object({
    search: z.string().optional(),
    status: z.string().optional(),
    plan: z.string().optional(),
  }).optional()).query(async ({ input, ctx }) => {
    const where: any = {};
    if (input?.search) {
      where.OR = [
        { name: { contains: input.search, mode: "insensitive" } },
        { slug: { contains: input.search, mode: "insensitive" } },
        { description: { contains: input.search, mode: "insensitive" } },
      ];
    }
    if (input?.status) where.isActive = input.status === "active";
    // if (input?.plan) ...
    const brands = await ctx.db.brand.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        teams: { include: { members: true } },
      },
    });
    const brandsWithUserCount = brands.map(brand => ({
      ...brand,
      userCount: brand.teams.reduce((sum, team) => sum + team.members.length, 0),
    }));
    return brandsWithUserCount;
  }),
}); 