import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const sdkRouter = createTRPCRouter({
  // Get all available SDKs
  getAvailableSDKs: publicProcedure.query(async ({ ctx }) => {
    // Get all active SDKs
    const sdks = await ctx.db.sDK.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        downloads: "desc", // Sort by popularity
      },
    });

    return sdks;
  }),

  // Get code examples by language
  getCodeExamples: publicProcedure
    .input(
      z.object({
        language: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      if (input?.language) {
        // Get code examples for specific language
        const examples = await ctx.db.codeExample.findMany({
          where: {
            language: input.language,
            isActive: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        });
        return examples;
      } else {
        // Get all code examples
        const examples = await ctx.db.codeExample.findMany({
          where: {
            isActive: true,
          },
          orderBy: [
            {
              language: "asc",
            },
            {
              createdAt: "desc",
            },
          ],
        });
        return examples;
      }
    }),

  // Get documentation by category
  getDocumentation: publicProcedure
    .input(
      z.object({
        category: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      if (input?.category) {
        // Get documentation for specific category
        const docs = await ctx.db.documentation.findMany({
          where: {
            category: input.category,
            isActive: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        });
        return docs;
      } else {
        // Get all documentation
        const docs = await ctx.db.documentation.findMany({
          where: {
            isActive: true,
          },
          orderBy: [
            {
              category: "asc",
            },
            {
              createdAt: "desc",
            },
          ],
        });
        return docs;
      }
    }),

  // Get SDK by ID
  getSDKById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const sdk = await ctx.db.sDK.findUnique({
        where: {
          id: input.id,
          isActive: true,
        },
      });

      if (!sdk) {
        throw new Error("SDK not found");
      }

      return sdk;
    }),

  // Get SDK download statistics
  getSDKStats: publicProcedure.query(async ({ ctx }) => {
    const totalSDKs = await ctx.db.sDK.count({
      where: {
        isActive: true,
      },
    });

    const totalDownloads = await ctx.db.sDK.aggregate({
      _sum: {
        downloads: true,
      },
      where: {
        isActive: true,
      },
    });

    const latestSDK = await ctx.db.sDK.findFirst({
      where: {
        isActive: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return {
      totalSDKs,
      totalDownloads: totalDownloads._sum.downloads || "0",
      latestSDK: latestSDK?.name || "None",
      latestVersion: latestSDK?.version || "None",
    };
  }),
});

