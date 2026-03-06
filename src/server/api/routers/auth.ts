import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as bcrypt from "bcrypt";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "@/server/api/trpc";
import nodemailer from "nodemailer";
import crypto from "crypto";

async function sendVerificationEmail({ email, name, token }: { email: string; name: string; token: string }) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  const verifyUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/verify-email?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@yourdomain.com',
    to: email,
    subject: 'Verify Your Account',
    html: `<p>Hello ${name},</p>
      <p>Thank you for registering. Please click the link below to verify your email address:</p>
      <p><a href="${verifyUrl}">Verify Email</a></p>
      <p>If you did not register, please ignore this email.</p>`
  });
}

async function sendOtpEmail({ email, name, otp }: { email: string; name: string; otp: string }) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@yourdomain.com',
    to: email,
    subject: 'Your OTP Code',
    html: `<p>Hello ${name},</p>
      <p>Your OTP code is: <b>${otp}</b></p>
      <p>This code will expire in 5 minutes.</p>
      <p>If you did not request this, please ignore this email.</p>`
  });
}

async function sendPasswordResetEmail({ email, name, token }: { email: string; name: string; token: string }) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/reset-password?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@yourdomain.com',
    to: email,
    subject: 'Reset Your Password',
    html: `<p>Hello ${name},</p>
      <p>You requested to reset your password. Please click the link below to reset it:</p>
      <p><a href="${resetUrl}">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you did not request this, please ignore this email.</p>`
  });
}

export const authRouter = createTRPCRouter({
  // Lightweight user validation endpoint - only checks if user exists in DB
  validateUser: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    
    // Simple count query - very lightweight
    const userCount = await ctx.db.user.count({
      where: { id: userId }
    });
    
    return { exists: userCount > 0 };
  }),

  register: publicProcedure
    .input(
      z.object({
        // Step 0: Business Email
        email: z.string().email("Must be a valid email"),
        agreeToTerms: z.boolean().default(false),
        receiveUpdates: z.boolean().default(false),
        
        // Step 1: Account Creation
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        password: z.string().min(8, "Password must be at least 8 characters")
          .regex(/^(?=.*[A-Za-z])(?=.*\d)/, "Password must contain at least one letter and one number"),
        
        // Step 2: Business Information
        companySize: z.enum(["SMALL_1_50", "MEDIUM_51_200", "LARGE_201_500", "ENTERPRISE_500_PLUS"]),
        businessType: z.enum(["RETAILER", "BRAND", "DISTRIBUTOR", "AGENCY", "OTHER"]),
        businessLocation: z.string().min(1, "Business location is required"),
        phone: z.string().optional(),
        
        // Step 3: E-Commerce Platform
        ecommercePlatform: z.enum(["SHOPIFY", "WOOCOMMERCE", "OPENCART", "MAGENTO", "IOS", "ANDROID", "OTHERS"]),
        platformNotes: z.string().optional(),
        
        // Legacy fields (auto-generated)
        name: z.string().optional(),
        role: z.string().optional().default("BRAND_MANAGER"),
        companyName: z.string().optional(),
        industry: z.string().optional(),
        country: z.string().optional(),
        consultation: z.boolean().optional().default(false),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const { 
        email, agreeToTerms, receiveUpdates,
        firstName, lastName, password,
        companySize, businessType, businessLocation, phone,
        ecommercePlatform, platformNotes
      } = input;

      // Check if email is already used
      const existingUser = await ctx.db.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Email sudah terdaftar.",
        });
      }

      // Hash password
      let hashedPassword: string;
      try {
        hashedPassword = await bcrypt.hash(password, 10);
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to hash password.",
        });
      }

      // Save user to database
      const newUser = await ctx.db.user.create({
        data: {
          name: `${firstName} ${lastName}`,
          email,
          password: hashedPassword,
          role: "BRAND_MANAGER",
          companyName: `${firstName} ${lastName} Company`, // Auto-generated
          phone: phone || "",
          industry: businessType, // Map business type to industry
          country: businessLocation,
          consultation: false,
          
          // NEW FIELDS
          firstName,
          lastName,
          companySize,
          businessType,
          businessLocation,
          ecommercePlatform,
          platformNotes,
          agreeToTerms,
          receiveUpdates,
        },
      });

      // Generate token and save to VerificationToken
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours
      await ctx.db.verificationToken.create({
        data: {
          identifier: email,
          token,
          expires,
        },
      });

      // Send verification email
      try {
        await sendVerificationEmail({ email, name: `${firstName} ${lastName}`, token });
      } catch (e) {
        // Log error, but don't fail the registration process
        console.error('Failed to send verification email:', e);
      }

      // Create default team for new user (except ADMIN)
      if (newUser.role !== 'ADMIN') {
        try {
          const base = String(`${firstName} ${lastName}` || email || newUser.id);
          const team = await ctx.db.team.create({
            data: {
              name: `${base} Default Team`,
              slug: `${base.toLowerCase().replace(/\s+/g, '-')}-${newUser.id.slice(0, 6)}-team`,
              description: `Default team for ${base}`,
              maxMembers: 1,
              isActive: true,
            }
          });

          // Add user as team owner
          await ctx.db.teamUser.create({
            data: {
              teamId: team.id,
              userId: newUser.id,
              role: "OWNER",
              isActive: true,
              acceptedAt: new Date(),
            }
          });
        } catch (teamError) {
          // Log error, but don't fail the registration process
          console.error('Failed to create default team:', teamError);
        }
      }

      return {
        message: "Registrasi berhasil",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
      };
    }),

  getUsers: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.user.findMany();
  }),

  getMyProfile: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId } });
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      role: user.role,
      hasPassword: !!user.password,
      bio: user.bio,
      timezone: user.timezone,
      emailNotifications: user.emailNotifications,
      pushNotifications: user.pushNotifications,
      salesAlerts: user.salesAlerts,
      weeklyReports: user.weeklyReports,
      lowStockAlerts: user.lowStockAlerts,
      loginNotificationEnabled: user.loginNotificationEnabled,
      theme: user.theme,
      accentColor: user.accentColor,
      compactMode: user.compactMode,
    };
  }),

  updatePassword: protectedProcedure
    .input(z.object({ password: z.string().min(6, "Password minimal 6 karakter") }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;
      const { password } = input;
      let hashedPassword: string;
      try {
        hashedPassword = await bcrypt.hash(password, 10);
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Gagal mengenkripsi password.",
        });
      }
      // Update password and emailVerified if not verified yet
      await ctx.db.user.update({
        where: { id: userId },
        data: {
          password: hashedPassword,
          emailVerified: new Date(),
        },
      });
      return { message: "Password berhasil diupdate dan akun sudah terverifikasi." };
  }),

  deleteUser : publicProcedure
    .input(z.object({ id : z.string()}))
    .mutation(async ({ input, ctx}) => {
      return await ctx.db.user.delete({
        where : { id : input.id }
      })
    }),

  resendVerificationEmail: protectedProcedure.mutation(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId } });
    if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
          // Generate new token and save to VerificationToken
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours
    await ctx.db.verificationToken.create({
      data: {
        identifier: user.email,
        token,
        expires,
      },
    });
    try {
      await sendVerificationEmail({ email: user.email, name: user.name, token });
    } catch (e) {
      console.error('Gagal mengirim ulang email verifikasi:', e);
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to send verification email" });
    }
    return { message: "Verification email sent" };
  }),

  verifyEmail: publicProcedure
    .input(z.object({ token: z.string(), email: z.string().email() }))
    .mutation(async ({ input, ctx }) => {
      const { token, email } = input;
      const record = await ctx.db.verificationToken.findUnique({
        where: { identifier_token: { identifier: email, token } },
      });
      if (!record || record.expires < new Date()) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Token invalid or expired" });
      }
              // Update user
      await ctx.db.user.update({
        where: { email },
        data: { emailVerified: new Date() },
      });
      // Delete token
      await ctx.db.verificationToken.delete({
        where: { identifier_token: { identifier: email, token } },
      });
      return { message: "Email verified successfully" };
    }),

  sendOtp: protectedProcedure.mutation(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId } });
    if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    // Check if there's an active OTP and not expired within 30 seconds
    const existingOtp = await ctx.db.twoFactorToken.findFirst({
      where: { userId, expires: { gt: new Date() } },
      orderBy: { expires: "desc" },
    });
    if (existingOtp) {
      const now = new Date();
      const expires = new Date(existingOtp.expires);
      const diffMs = expires.getTime() - now.getTime();
      // OTP valid for 5 minutes, if remaining expired > 4:30 (meaning created < 30 seconds ago), don't send new one
      if (diffMs > 4.5 * 60 * 1000) {
        return { message: "OTP recently sent" };
      }
    }
    // Delete old OTP
    await ctx.db.twoFactorToken.deleteMany({ where: { userId } });
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await ctx.db.twoFactorToken.create({ data: { userId, otp, expires } });
    try {
      await sendOtpEmail({ email: user.email, name: user.name, otp });
    } catch (e) {
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to send OTP email" });
    }
    return { message: "OTP sent" };
  }),
  resendOtp: protectedProcedure.mutation(async ({ ctx }) => {
    // Same as sendOtp
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId } });
    if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    await ctx.db.twoFactorToken.deleteMany({ where: { userId } });
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);
    await ctx.db.twoFactorToken.create({ data: { userId, otp, expires } });
    try {
      await sendOtpEmail({ email: user.email, name: user.name, otp });
    } catch (e) {
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to resend OTP email" });
    }
    return { message: "OTP resent" };
  }),
  verifyOtp: protectedProcedure
    .input(z.object({ otp: z.string().length(6) }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;
      const { otp } = input;
      const record = await ctx.db.twoFactorToken.findFirst({
        where: { userId, otp },
      });
      if (!record || record.expires < new Date()) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "OTP is invalid or has expired" });
      }
      // Delete OTP after successful verification
      await ctx.db.twoFactorToken.delete({ where: { id: record.id } });
      return { message: "OTP verified" };
    }),
  // Get and update user security settings
  getSecuritySettings: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({ where: { id: ctx.session.user.id } });
    if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    return {
      twoFactorEnabled: user.twoFactorEnabled,
      loginNotificationEnabled: user.loginNotificationEnabled,
    };
  }),
  updateSecuritySettings: protectedProcedure.input(
    z.object({
      twoFactorEnabled: z.boolean().optional(),
      loginNotificationEnabled: z.boolean().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    const user = await ctx.db.user.findUnique({ where: { id: ctx.session.user.id } });
    if (!user) throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
    const updated = await ctx.db.user.update({
      where: { id: ctx.session.user.id },
      data: {
        twoFactorEnabled: input.twoFactorEnabled ?? user.twoFactorEnabled,
        loginNotificationEnabled: input.loginNotificationEnabled ?? user.loginNotificationEnabled,
      },
    });
    return {
      twoFactorEnabled: updated.twoFactorEnabled,
      loginNotificationEnabled: updated.loginNotificationEnabled,
    };
  }),

  forgotPassword: publicProcedure
    .input(z.object({ email: z.string().email("Must be a valid email") }))
    .mutation(async ({ input, ctx }) => {
      const { email } = input;
      
      // Check if user with that email exists
      const user = await ctx.db.user.findUnique({
        where: { email },
      });

      if (!user) {
        // For security, don't tell if email doesn't exist
        return { message: "If an account with that email exists, a password reset link has been sent." };
      }

      // Delete old password reset tokens if any
      await ctx.db.passwordResetToken.deleteMany({
        where: { identifier: email },
      });

      // Generate new token
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

      // Save token to database
      await ctx.db.passwordResetToken.create({
        data: {
          identifier: email,
          token,
          expires,
        },
      });

      // Send password reset email
      try {
        await sendPasswordResetEmail({ email, name: user.name, token });
      } catch (error) {
        console.error('Failed to send password reset email:', error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to send password reset email",
        });
      }

      return { message: "If an account with that email exists, a password reset link has been sent." };
    }),

  resetPassword: publicProcedure
    .input(z.object({
      token: z.string(),
      email: z.string().email(),
      password: z.string().min(6, "Password must be at least 6 characters"),
    }))
    .mutation(async ({ input, ctx }) => {
      const { token, email, password } = input;

      // Check if token is valid and not expired
      const resetToken = await ctx.db.passwordResetToken.findUnique({
        where: { identifier_token: { identifier: email, token } },
      });

      if (!resetToken || resetToken.expires < new Date()) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Invalid or expired reset token",
        });
      }

      // Hash new password
      let hashedPassword: string;
      try {
        hashedPassword = await bcrypt.hash(password, 10);
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to hash password",
        });
      }

      // Update user password
      await ctx.db.user.update({
        where: { email },
        data: {
          password: hashedPassword,
          emailVerified: new Date(), // Ensure email is verified
        },
      });

      // Delete password reset token
      await ctx.db.passwordResetToken.delete({
        where: { identifier_token: { identifier: email, token } },
      });

      return { message: "Password has been reset successfully" };
    }),

  validateRegistration: publicProcedure
    .input(z.object({
      email: z.string().email("Invalid email format").optional(),
      companyName: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const result = {
        email: { isAvailable: true, message: "" },
        companyName: { isAvailable: true, message: "" }
      };

      // Validate email if provided
      if (input.email) {
        const existingUser = await ctx.db.user.findUnique({
          where: { email: input.email }
        });
        
        if (existingUser) {
          result.email.isAvailable = false;
          result.email.message = "This email is already registered";
        }
      }

      // Validate company name if provided
      if (input.companyName) {
        const existingBrand = await ctx.db.brand.findUnique({
          where: { name: input.companyName }
        });
        
        if (existingBrand) {
          result.companyName.isAvailable = false;
          result.companyName.message = "A company with this name already exists";
        }
      }

      return result;
    }),

  updateProfile: protectedProcedure
    .input(z.object({
      firstName: z.string().min(1, "First name is required"),
      lastName: z.string().min(1, "Last name is required"),
      email: z.string().email("Invalid email format"),
      bio: z.string().optional(),
      timezone: z.string().default("utc"),
      image: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        console.log('Update profile input:', input);
        console.log('Session user:', ctx.session.user);
        
        // Check if email is already taken by another user (exclude current user)
        if (input.email !== ctx.session.user.email) {
          console.log('Email changed, checking availability...');
          console.log('Current session email:', ctx.session.user.email);
          console.log('New email:', input.email);
          
          const existingUser = await ctx.db.user.findFirst({
            where: { 
              email: input.email,
              id: { not: ctx.session.user.id } // Exclude current user
            }
          });
          
          if (existingUser) {
            throw new TRPCError({
              code: "CONFLICT",
              message: "This email is already registered by another user",
            });
          }
        } else {
          console.log('Email unchanged, skipping availability check');
        }

        // Update user profile
        console.log('Updating user with data:', {
          name: `${input.firstName} ${input.lastName}`.trim(),
          email: input.email,
          bio: input.bio,
          timezone: input.timezone,
          image: input.image,
        });
        
        const updatedUser = await ctx.db.user.update({
          where: { id: ctx.session.user.id },
          data: {
            name: `${input.firstName} ${input.lastName}`.trim(),
            email: input.email,
            bio: input.bio,
            timezone: input.timezone,
            image: input.image,
            updatedAt: new Date(),
          },
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            bio: true,
            timezone: true,
            updatedAt: true,
          }
        });

        console.log('Profile updated successfully:', updatedUser);
        return {
          success: true,
          message: "Profile updated successfully",
          data: updatedUser
        };
      } catch (error) {
        console.error("Error updating profile:", error);
        console.error("Error details:", {
          message: error instanceof Error ? error.message : 'Unknown error',
          stack: error instanceof Error ? error.stack : undefined,
        });
        if (error instanceof TRPCError) {
          throw error;
        }
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to update profile",
        });
      }
    }),

  updateNotificationPreferences: protectedProcedure
    .input(z.object({
      emailNotifications: z.boolean(),
      pushNotifications: z.boolean(),
      salesAlerts: z.boolean(),
      weeklyReports: z.boolean(),
      lowStockAlerts: z.boolean(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const updatedUser = await ctx.db.user.update({
          where: { id: ctx.session.user.id },
          data: {
            emailNotifications: input.emailNotifications,
            pushNotifications: input.pushNotifications,
            salesAlerts: input.salesAlerts,
            weeklyReports: input.weeklyReports,
            lowStockAlerts: input.lowStockAlerts,
            updatedAt: new Date(),
          },
          select: {
            id: true,
            emailNotifications: true,
            pushNotifications: true,
            salesAlerts: true,
            weeklyReports: true,
            lowStockAlerts: true,
            updatedAt: true,
          }
        });

        return {
          success: true,
          message: "Notification preferences updated successfully",
          data: updatedUser
        };
      } catch (error) {
        console.error("Error updating notification preferences:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to update notification preferences",
        });
      }
    }),

  updateAppearanceSettings: protectedProcedure
    .input(z.object({
      theme: z.enum(['light', 'dark', 'system']),
      accentColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid hex color format"),
      compactMode: z.boolean(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const updatedUser = await ctx.db.user.update({
          where: { id: ctx.session.user.id },
          data: {
            theme: input.theme,
            accentColor: input.accentColor,
            compactMode: input.compactMode,
            updatedAt: new Date(),
          },
          select: {
            id: true,
            theme: true,
            accentColor: true,
            compactMode: true,
            updatedAt: true,
          }
        });

        return {
          success: true,
          message: "Appearance settings updated successfully",
          data: updatedUser
        };
      } catch (error) {
        console.error("Error updating appearance settings:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to update appearance settings",
        });
      }
    }),

  // Integration management
  getUserIntegrations: protectedProcedure.query(async ({ ctx }) => {
    try {
      const integrations = await ctx.db.userIntegration.findMany({
        where: { userId: ctx.session.user.id },
        orderBy: { createdAt: 'asc' }
      });
      return integrations;
    } catch (error) {
      console.error("Error fetching user integrations:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch user integrations",
      });
    }
  }),

  connectIntegration: protectedProcedure
    .input(z.object({
      integrationName: z.string(),
      apiKey: z.string().optional(),
      secretKey: z.string().optional(),
      metadata: z.record(z.any()).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const integration = await ctx.db.userIntegration.upsert({
          where: {
            userId_integrationName: {
              userId: ctx.session.user.id,
              integrationName: input.integrationName,
            }
          },
          update: {
            isConnected: true,
            apiKey: input.apiKey,
            secretKey: input.secretKey,
            metadata: input.metadata,
            connectedAt: new Date(),
            disconnectedAt: null,
            updatedAt: new Date(),
          },
          create: {
            userId: ctx.session.user.id,
            integrationName: input.integrationName,
            isConnected: true,
            apiKey: input.apiKey,
            secretKey: input.secretKey,
            metadata: input.metadata,
            connectedAt: new Date(),
          }
        });

        return {
          success: true,
          message: `${input.integrationName} connected successfully`,
          data: integration
        };
      } catch (error) {
        console.error("Error connecting integration:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to connect integration",
        });
      }
    }),

  disconnectIntegration: protectedProcedure
    .input(z.object({
      integrationName: z.string(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const integration = await ctx.db.userIntegration.upsert({
          where: {
            userId_integrationName: {
              userId: ctx.session.user.id,
              integrationName: input.integrationName,
            }
          },
          update: {
            isConnected: false,
            disconnectedAt: new Date(),
            updatedAt: new Date(),
          },
          create: {
            userId: ctx.session.user.id,
            integrationName: input.integrationName,
            isConnected: false,
            disconnectedAt: new Date(),
          }
        });

        return {
          success: true,
          message: `${input.integrationName} disconnected successfully`,
          data: integration
        };
      } catch (error) {
        console.error("Error disconnecting integration:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to disconnect integration",
        });
      }
    }),

  updateIntegrationCredentials: protectedProcedure
    .input(z.object({
      integrationName: z.string(),
      apiKey: z.string().optional(),
      secretKey: z.string().optional(),
      metadata: z.record(z.any()).optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      try {
        const integration = await ctx.db.userIntegration.upsert({
          where: {
            userId_integrationName: {
              userId: ctx.session.user.id,
              integrationName: input.integrationName,
            }
          },
          update: {
            apiKey: input.apiKey,
            secretKey: input.secretKey,
            metadata: input.metadata,
            updatedAt: new Date(),
          },
          create: {
            userId: ctx.session.user.id,
            integrationName: input.integrationName,
            isConnected: false,
            apiKey: input.apiKey,
            secretKey: input.secretKey,
            metadata: input.metadata,
          }
        });

        return {
          success: true,
          message: `${input.integrationName} credentials updated successfully`,
          data: integration
        };
      } catch (error) {
        console.error("Error updating integration credentials:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to update integration credentials",
        });
      }
    }),

  initializeUserIntegrations: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      const defaultIntegrations = [
        "Developer Keys",
        "Shopify", 
        "Google Analytics",
        "Mailchimp",
        "Stripe"
      ];

      const existingIntegrations = await ctx.db.userIntegration.findMany({
        where: { 
          userId: ctx.session.user.id,
          integrationName: { in: defaultIntegrations }
        }
      });

      const existingNames = existingIntegrations.map(i => i.integrationName);
      const missingIntegrations = defaultIntegrations.filter(name => !existingNames.includes(name));

      if (missingIntegrations.length > 0) {
        const newIntegrations = await Promise.all(
          missingIntegrations.map(name =>
            ctx.db.userIntegration.create({
              data: {
                userId: ctx.session.user.id,
                integrationName: name,
                isConnected: false,
              }
            })
          )
        );

        return {
          success: true,
          message: `Initialized ${newIntegrations.length} integrations`,
          data: newIntegrations
        };
      }

      return {
        success: true,
        message: "All integrations already initialized",
        data: []
      };
    } catch (error) {
      console.error("Error initializing user integrations:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to initialize integrations",
      });
    }
  }),
});
