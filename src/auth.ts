import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { httpSignIn } from "./features/auth/api";
import { AdminUser } from "./features/auth/types";
import { AxiosError } from "axios";

export const { handlers, signIn, signOut, auth, unstable_update } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "" },
        password: { label: "Password", type: "text" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;

        if (!email || !password) throw new Error("Missing email or password");

        try {
          const res = await httpSignIn(email, password);
          if (res instanceof AxiosError) {
            throw new Error(res.data?.message || res.message || "Login failed");
          }
          const authData = res.data.data;
          return { ...authData.user, accessToken: authData.token };
        } catch (err: any) {
          throw new Error(err?.response?.data?.message || err.response.message || "Login failed");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const { accessToken, ...authUser } = user;
        token.user = authUser as AdminUser;
        token.accessToken = accessToken;
      }

      return token;
    },

    async session({ session, token }) {
      session.user = { ...token.user, accessToken: "", emailVerified: null };
      session.accessToken = token.accessToken;

      return session;
    },
  },
  secret: process.env.AUTH_SECRET,

});
