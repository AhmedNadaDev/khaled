/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { createTRPCRouter, publicProcedure, protectedProcedure } from "@/server/api/trpc";
import { z } from "zod";
import { uploadFile } from '@/utils/uploadFile';
import formidable from 'formidable';
import { Readable } from 'stream';

export const supportTicketRouter = createTRPCRouter({
  getAllTickets: publicProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(20),
      status: z.enum(["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"]).optional(),
      priority: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]).optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      search: z.string().optional(),
      archived: z.boolean().optional(),
    }))
    .query(async ({ input, ctx }) => {
      const { page, limit, status, priority, dateFrom, dateTo, search, archived } = input;
      const skip = (page - 1) * limit;

      // Build where clause
      const where: any = {};
      if (typeof archived === 'boolean') {
        where.archived = archived;
      } else {
        where.archived = false;
      }
      if (status) where.status = status;
      if (priority) where.priority = priority;
      
      // Date range filter
      if (dateFrom || dateTo) {
        where.createdAt = {};
        if (dateFrom) {
          where.createdAt.gte = new Date(dateFrom);
        }
        if (dateTo) {
          where.createdAt.lte = new Date(dateTo);
        }
      }

      // Search filter
      if (search?.trim()) {
        where.OR = [
          { subject: { contains: search, mode: 'insensitive' } },
          { user: { name: { contains: search, mode: 'insensitive' } } },
          { user: { brand: { name: { contains: search, mode: 'insensitive' } } } },
          { id: { contains: search, mode: 'insensitive' } }, // Tambahkan pencarian berdasarkan id tiket
        ];
      }

      // Get total count
      const totalCount = await ctx.db.supportTicket.count({ where });

      // Get tickets with pagination
      const tickets = await ctx.db.supportTicket.findMany({
        where,
        include: {
          user: {
            include: {
              brand: true,
            },
          },
          messages: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      });

      return {
        tickets,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
          hasNext: page < Math.ceil(totalCount / limit),
          hasPrev: page > 1,
        },
      };
    }),
  createTicket: protectedProcedure
    .input(z.object({
      subject: z.string().min(3),
      priority: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]),
      category: z.enum(["TECHNICAL", "BILLING", "INTEGRATION", "AI_PERFORMANCE", "FEATURE_REQUEST", "OTHER"]),
      message: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Get user ID from session
      if (!ctx.session?.user?.id) {
        throw new Error("User not authenticated");
      }

      const ticket = await ctx.db.supportTicket.create({
        data: {
          userId: ctx.session.user.id,
          subject: input.subject,
          priority: input.priority,
          category: input.category,
        },
      });
      
      if (input.message && input.message.trim() !== "") {
        await ctx.db.supportMessage.create({
          data: {
            ticketId: ticket.id,
            senderId: ctx.session.user.id,
            senderType: "USER",
            message: input.message,
          },
        });
      }
      return ticket;
    }),
  getTicketById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      return await ctx.db.supportTicket.findUnique({
        where: { id: input.id },
        include: {
          user: { include: { brand: true } },
          messages: {
            include: {
              sender: true,
            },
            orderBy: { createdAt: 'asc' },
          },
        },
      });
    }),
  updateTicketStatus: publicProcedure
    .input(z.object({
      id: z.string(),
      status: z.enum(["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"]),
    }))
    .mutation(async ({ input, ctx }) => {
      return await ctx.db.supportTicket.update({
        where: { id: input.id },
        data: { status: input.status },
      });
    }),
  addMessage: protectedProcedure
    .input(z.object({
      ticketId: z.string(),
      message: z.string(),
      senderType: z.enum(["USER", "ADMIN"]),
      attachmentUrl: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Validasi: jika tidak ada attachmentUrl, message wajib minimal 1 karakter
      if ((!input.attachmentUrl || input.attachmentUrl === "") && (!input.message || input.message.trim().length < 1)) {
        throw new Error("Pesan tidak boleh kosong jika tidak ada attachment");
      }
      // Debug: cek session user
      console.log("Session user:", ctx.session?.user);
      console.log("User ID:", ctx.session?.user?.id);
      
      // Validasi tiket harus BUKAN CLOSED untuk bisa direspon
      const ticket = await ctx.db.supportTicket.findUnique({
        where: { id: input.ticketId },
        select: { status: true, subject: true, cancelled: true },
      });
      
      if (!ticket) {
        throw new Error("Tiket tidak ditemukan");
      }
      
      if (ticket.status === "CLOSED" || ticket.cancelled) {
        throw new Error(`Ticket is closed or cancelled. No further messages allowed.`);
      }
      
      // Get sender ID from session
      if (!ctx.session?.user?.id) {
        throw new Error("User not authenticated");
      }
      
      const senderId = ctx.session.user.id;

      // Update firstResponseAt jika ini adalah pesan admin pertama
      if (input.senderType === "ADMIN") {
        const existingAdminMessages = await ctx.db.supportMessage.count({
          where: {
            ticketId: input.ticketId,
            senderType: "ADMIN",
          },
        });

        if (existingAdminMessages === 0) {
          await ctx.db.supportTicket.update({
            where: { id: input.ticketId },
            data: { firstResponseAt: new Date() },
          });
        }
      }

      // Create the message
      const message = await ctx.db.supportMessage.create({
        data: {
          ticketId: input.ticketId,
          senderId: senderId,
          senderType: input.senderType,
          message: input.message,
          attachmentUrl: input.attachmentUrl, // simpan attachmentUrl
        },
        include: {
          sender: true,
        },
      });

      // Update ticket hasUnreadMessages berdasarkan sender type
      if (input.senderType === "ADMIN") {
        // Jika admin kirim pesan, mark as unread untuk user
        await ctx.db.supportTicket.update({
          where: { id: input.ticketId },
          data: { 
            hasUnreadMessages: true,
            lastReadByAdmin: new Date(),
          },
        });
      } else {
        // Jika user kirim pesan, mark as read (tidak ada notifikasi unread untuk user)
        await ctx.db.supportTicket.update({
          where: { id: input.ticketId },
          data: { 
            hasUnreadMessages: false,
            lastReadByUser: new Date(),
          },
        });
      }

      return message;
    }),
  getAverageResponseTime: publicProcedure.query(async ({ ctx }) => {
    const tickets = await ctx.db.supportTicket.findMany({
      where: {
        firstResponseAt: { not: null },
      },
      select: {
        createdAt: true,
        firstResponseAt: true,
      },
    });

    if (tickets.length === 0) {
      return { averageHours: 0 };
    }

    const totalHours = tickets.reduce((sum, ticket) => {
      const responseTime = ticket.firstResponseAt!.getTime() - ticket.createdAt.getTime();
      return sum + (responseTime / (1000 * 60 * 60)); // Convert to hours
    }, 0);

    return { averageHours: Math.round(totalHours / tickets.length) };
  }),

  getTicketStats: publicProcedure
    .input(z.object({ archived: z.boolean().optional() }).optional())
    .query(async ({ input, ctx }) => {
      const archived = input?.archived;
      const where: any = {};
      if (typeof archived === 'boolean') {
        where.archived = archived;
      }
      const stats = await ctx.db.supportTicket.groupBy({
        by: ['status'],
        where,
        _count: { status: true }
      });
      const priorityStats = await ctx.db.supportTicket.groupBy({
        by: ['priority'],
        where,
        _count: { priority: true }
      });
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const resolvedToday = await ctx.db.supportTicket.count({
        where: {
          ...where,
          status: { in: ['ANSWERED', 'CLOSED'] },
          updatedAt: { gte: today }
        }
      });
      return {
        byStatus: stats.reduce((acc, item) => {
          acc[item.status] = item._count.status;
          return acc;
        }, {} as Record<string, number>),
        byPriority: priorityStats.reduce((acc, item) => {
          acc[item.priority] = item._count.priority;
          return acc;
        }, {} as Record<string, number>),
        resolvedToday
      };
    }),

  getUserTickets: protectedProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(20),
      status: z.enum(["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"]).optional(),
      priority: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]).optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      search: z.string().optional(),
    }))
    .query(async ({ input, ctx }) => {
      const { page, limit, status, priority, dateFrom, dateTo, search } = input;
      const skip = (page - 1) * limit;

      // Get user ID from session
      if (!ctx.session?.user?.id) {
        throw new Error("User not authenticated");
      }

      // Build where clause
      const where: any = {
        userId: ctx.session.user.id, // Only user's own tickets
        archived: false,
      };
      
      if (status) where.status = status;
      if (priority) where.priority = priority;
      
      // Date range filter
      if (dateFrom || dateTo) {
        where.createdAt = {};
        if (dateFrom) {
          where.createdAt.gte = new Date(dateFrom);
        }
        if (dateTo) {
          where.createdAt.lte = new Date(dateTo);
        }
      }

      // Search filter
      if (search?.trim()) {
        where.OR = [
          { subject: { contains: search, mode: 'insensitive' } },
          { id: { contains: search, mode: 'insensitive' } }, // Tambahkan pencarian berdasarkan id tiket
        ];
      }

      // Get total count
      const totalCount = await ctx.db.supportTicket.count({ where });

      // Get tickets with pagination
      const tickets = await ctx.db.supportTicket.findMany({
        where,
        include: {
          user: {
            include: {
              brand: true,
            },
          },
          messages: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      });

      return {
        tickets,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
          hasNext: page < Math.ceil(totalCount / limit),
          hasPrev: page > 1,
        },
      };
    }),

  getUserTicketStats: protectedProcedure.query(async ({ ctx }) => {
    // Get user ID from session
    if (!ctx.session?.user?.id) {
      throw new Error("User not authenticated");
    }

    const stats = await ctx.db.supportTicket.groupBy({
      by: ['status'],
      where: { userId: ctx.session.user.id },
      _count: { status: true }
    });

    const priorityStats = await ctx.db.supportTicket.groupBy({
      by: ['priority'],
      where: { userId: ctx.session.user.id },
      _count: { priority: true }
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const resolvedToday = await ctx.db.supportTicket.count({
      where: {
        userId: ctx.session.user.id,
        status: { in: ['ANSWERED', 'CLOSED'] },
        updatedAt: { gte: today }
      }
    });

    // Get average response time for user's tickets
    const userTicketsWithResponse = await ctx.db.supportTicket.findMany({
      where: {
        userId: ctx.session.user.id,
        firstResponseAt: { not: null },
      },
      select: {
        createdAt: true,
        firstResponseAt: true,
      },
    });

    let averageHours = 0;
    if (userTicketsWithResponse.length > 0) {
      const totalHours = userTicketsWithResponse.reduce((sum, ticket) => {
        const responseTime = ticket.firstResponseAt!.getTime() - ticket.createdAt.getTime();
        return sum + (responseTime / (1000 * 60 * 60));
      }, 0);
      averageHours = Math.round(totalHours / userTicketsWithResponse.length);
    }

    // Count unread tickets
    const unreadTickets = await ctx.db.supportTicket.count({
      where: {
        userId: ctx.session.user.id,
        hasUnreadMessages: true,
      },
    });

    return {
      byStatus: stats.reduce((acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      }, {} as Record<string, number>),
      byPriority: priorityStats.reduce((acc, item) => {
        acc[item.priority] = item._count.priority;
        return acc;
      }, {} as Record<string, number>),
      resolvedToday,
      averageHours,
      totalTickets: stats.reduce((sum, item) => sum + item._count.status, 0),
      unreadTickets,
    };
  }),

  markTicketAsRead: protectedProcedure
    .input(z.object({
      ticketId: z.string(),
      readerType: z.enum(["USER", "ADMIN"]),
    }))
    .mutation(async ({ input, ctx }) => {
      const { ticketId, readerType } = input;

      // Get user ID from session
      if (!ctx.session?.user?.id) {
        throw new Error("User not authenticated");
      }

      // Update ticket read status
      const updateData: any = {
        hasUnreadMessages: false,
      };

      if (readerType === "USER") {
        updateData.lastReadByUser = new Date();
      } else {
        updateData.lastReadByAdmin = new Date();
      }

      await ctx.db.supportTicket.update({
        where: { id: ticketId },
        data: updateData,
      });

      // Update all messages in this ticket as read
      const updateMessageData: any = {};
      if (readerType === "USER") {
        updateMessageData.readByUser = new Date();
      } else {
        updateMessageData.readByAdmin = new Date();
      }

      await ctx.db.supportMessage.updateMany({
        where: { 
          ticketId: ticketId,
          ...(readerType === "USER" 
            ? { readByUser: null }
            : { readByAdmin: null }
          )
        },
        data: updateMessageData,
      });

      return { success: true };
    }),

  getUnreadTicketsCount: protectedProcedure.query(async ({ ctx }) => {
    // Get user ID from session
    if (!ctx.session?.user?.id) {
      throw new Error("User not authenticated");
    }

    // Count unread tickets for user
    const unreadTickets = await ctx.db.supportTicket.count({
      where: {
        userId: ctx.session.user.id,
        hasUnreadMessages: true,
      },
    });

    return { unreadTickets };
  }),

  uploadAttachment: protectedProcedure
    .input(z.object({ ticketId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      // Hanya contoh, implementasi upload file via tRPC perlu custom handler (karena tRPC tidak handle multipart langsung)
      // Untuk Next.js API Route, biasanya pakai /api/upload endpoint terpisah
      throw new Error('Not implemented: Gunakan API Route /api/upload-support-attachment untuk upload file.');
    }),
  archiveTicket: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return await ctx.db.supportTicket.update({
        where: { id: input.id },
        data: { archived: true },
      });
    }),
  unarchiveTicket: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return await ctx.db.supportTicket.update({
        where: { id: input.id },
        data: { archived: false },
      });
    }),
  cancelTicket: protectedProcedure
    .input(z.object({ id: z.string(), reason: z.string().optional() }))
    .mutation(async ({ input, ctx }) => {
      // Get user ID from session
      if (!ctx.session?.user?.id) {
        throw new Error("User not authenticated");
      }
      // Update ticket: set status CLOSED, cancelled true, cancelledBy, cancelledAt, cancelledReason
      return await ctx.db.supportTicket.update({
        where: { id: input.id, userId: ctx.session.user.id },
        data: {
          status: "CLOSED",
          cancelled: true,
          cancelledBy: ctx.session.user.id,
          cancelledAt: new Date(),
          cancelledReason: input.reason,
        },
      });
    }),
}); 