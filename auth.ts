import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
  ],

  callbacks: {
    async signIn({ profile }) {
      // ONLY YOUR GMAIL ALLOWED
      return profile?.email === "mkawsar.eteruet@gmail.com";
    },
  },

  pages: {
    signIn: "/admin-login",
  },

  secret: process.env.AUTH_SECRET,
});