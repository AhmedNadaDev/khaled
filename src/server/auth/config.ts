import { PrismaAdapter } from "@auth/prisma-adapter";
import { type DefaultSession, type NextAuthConfig, type User as NextAuthUser, type Account as NextAuthAccount, type Profile as NextAuthProfile } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { db } from "@/server/db";
import bcrypt from "bcrypt";

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      // ...other properties
      // role: UserRole;
      role : string;
    } & DefaultSession["user"];
    provider?: string; // <--- tambahkan ini
  }

  // interface User {
  //   // ...other properties
  //   // role: UserRole;
  // }
}

/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authConfig = {
  providers: [
    /**
     * ...add more providers here.
     *
     * Most other providers require a bit more work than the Discord provider. For example, the
     * GitHub provider requires you to add the `refresh_token_expires_in` field to the Account
     * model. Refer to the NextAuth.js docs for the provider you want to use. Example:
     *
     * @see https://next-auth.js.org/providers/github
     */
    DiscordProvider,
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "" },
        password: { label: "Password", type: "password", placeholder: "" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Email and password are required");
        }

        const user = await db.user.findUnique({
          where: { email: credentials.email as string },
        });

        // Ambil IP dan userAgent jika ingin (opsional, diisi null di sini)
        const ipAddress = null;
        const userAgent = null;
        const email = credentials.email as string;
        const userId = user?.id ?? null;

        // Helper: fungsi untuk log gagal dan suspicious
        async function logFailedLogin() {
          await db.auditLog.create({
            data: {
              userId,
              teamId: null,
              action: "LOGIN_FAILED",
              description: `Failed login attempt for email: ${email}`,
              ipAddress,
              userAgent,
              type: "SECURITY",
            },
          });

          // Hitung gagal login 10 menit terakhir untuk email ini
          const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
          const failedCount = await db.auditLog.count({
            where: {
              action: "LOGIN_FAILED",
              OR: [
                { userId },
                { description: { contains: email } },
              ],
              createdAt: { gte: tenMinutesAgo },
            },
          });
          if (failedCount >= 3) {
            await db.auditLog.create({
              data: {
                userId,
                teamId: null,
                action: "SUSPICIOUS_ACTIVITY",
                description: `Suspicious activity: more than 3 failed login attempts for email: ${email}`,
                ipAddress,
                userAgent,
                type: "SECURITY",
              },
            });
          }
        }

        if (!user) {
          await logFailedLogin();
          return null;
        }

        const isValid = await bcrypt.compare(
          typeof credentials.password === "string" ? credentials.password : "",
          String(user.password)
        );
        if (!isValid) {
          await logFailedLogin();
          return null;
        }

        // Log login sukses di sini (selain di callback signIn)
        // (Dihapus agar tidak double log)
        // try {
        //   await db.auditLog.create({
        //     data: {
        //       userId: user.id,
        //       teamId: null,
        //       action: "LOGIN",
        //       description: `User logged in with credentials`,
        //       ipAddress,
        //       userAgent,
        //     },
        //   });
        // } catch (e) {
        //   // Optional: log error
        // }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role : user.role,
        };
      }
    }),
  ],
  session : {
    strategy: 'jwt',
    // By default, the session duration in NextAuth.js is 30 days. You can change it to a shorter duration if needed.
    // maxAge: 7 * 24 * 60 * 60, // 7 hari
    // updateAge: 1 * 24 * 60 * 60, // refresh setiap hari
    maxAge: 24 * 60 * 60,      // 1 hari dalam detik (86400 detik)
    updateAge: 60 * 60,        // token akan di-refresh setiap 1 jam (3600 detik)


  },
  pages: {
    // You can customize the sign-in page, error page, etc. by providing custom paths.
    signIn: '/auth',
  },
  trustHost: true,
  adapter: PrismaAdapter(db),
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        const existing = await db.user.findUnique({ where: { id: user.id } });
        if (existing && !existing.emailVerified) {
          await db.user.update({
            where: { id: user.id },
            data: { emailVerified: new Date() },
          });
        }
      }
      // Activity log: login
      try {
        await db.auditLog.create({
          data: {
            userId: user.id,
            teamId: null,
            action: "LOGIN",
            description: `User logged in with ${account?.provider ?? "credentials"}`,
            ipAddress: null, // Optionally, get from request if available
            userAgent: null, // Optionally, get from request if available
            type: "SECURITY",
          },
        });
      } catch (e) { /* ignore error */ }
      return true;
    },
    // THIS IS CODE OLD SESSION CALLBACK
    // session: ({ session, user }) => ({
    //   ...session,
    //   user: {
    //     ...session.user,
    //     id: user.id,
    //   },
    // }),

    async session({ session, token }) {
      if (token?.user && session.user) {
        const user = token.user as { id: string; role: string; email: string };
        session.user = {
          ...session.user,
          id: user.id,
          role: user.role,
          email: user.email,
        };
      }
      // Tambahkan provider ke session
      if (typeof token?.provider === "string") {
        session.provider = token.provider;
      }
      return session;
    },
    // This callback is called whenever a JWT is created or updated.
    async jwt({ token, user, account }) {
      if (user) {
        const u = user as { id: string; name: string; email: string; role: string };
        token.user = {
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
        };
      }
      // Tambahkan provider ke token saat login
      if (account) {
        token.provider = account.provider;
      }
      return token;
    },
  },
  events: {
    async createUser(args: any) {
      const user = args?.user;
      const account = args?.account;
      // Jika provider Google, update emailVerified
      if (account && account.provider === 'google') {
        const existing = await db.user.findUnique({ where: { id: user.id } });
        if (existing) {
          await db.user.update({
            where: { id: user.id },
            data: { emailVerified: new Date() },
          });
        }
      }
      // Buat team default untuk user baru (kecuali ADMIN)
      const freshUser = await db.user.findUnique({ where: { id: user.id } });
      if (freshUser && freshUser.role !== 'ADMIN') {
        // Cek jika sudah ada team
        const existingTeam = await db.team.findFirst({
          where: { members: { some: { userId: user.id } } }
        });
        if (!existingTeam) {
          const base = String(freshUser.name || freshUser.email || freshUser.id);
          await db.team.create({
            data: {
              name: `${base} Default Team`,
              slug: `${base.toLowerCase().replace(/\s+/g, '-')}-${freshUser.id.slice(0, 6)}-team`,
              description: `Default team for ${base}`,
              members: {
                create: [
                  { userId: user.id, role: "OWNER" }
                ]
              }
            }
          });
        }
      }
    },
  },
} satisfies NextAuthConfig;
