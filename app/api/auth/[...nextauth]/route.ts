import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { prisma } from "../../../../lib/db";// Import prisma

export const authOptions = {
  adapter: PrismaAdapter(prisma), // Use Prisma adapter
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Find user in DATABASE (not in-memory)
        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          }
        });

        if (!user || !user.password) {
          return null;
        }

        // Compare password with bcrypt
        const isPasswordValid = await bcrypt.compare(
          credentials.password, 
          user.password
        );

        if (!isPasswordValid) {
          return null;
        }

        // Return user object without password
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? "",
          image: user.image ?? "",
        };
      }
    })
  ],
  pages: { 
    signIn: "/login",
    signUp: "/signup",
  },
  session: {
    strategy: "jwt" as const,
  },
  callbacks: {
    async session({ session, token }: { session: any; token: any }) {
      if (token) {
        session.user.id = token.sub;
        
        // Add user data from database to session
        if (token.sub) {
          const user = await prisma.user.findUnique({
            where: { id: token.sub },
            select: {
              skills: true,
              needs: true,
              year: true,
              major: true,
              university: true,
              location: true,
              bio: true,
            }
          });
          
          // Parse the JSON strings into arrays
          if (user) {
            session.user.profile = {
              ...user,
              skills: JSON.parse(user.skills || "[]"),
              needs: JSON.parse(user.needs || "[]"),
            };
          }
        }
      }
      return session;
    },
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };