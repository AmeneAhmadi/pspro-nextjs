import CredentialsProvider from "next-auth/providers/credentials";
import { users } from "@/app/data/users";

export const authOptions = {
  //  secret: process.env.NEXTAUTH_SECRET,
 secret: "test-secret",
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        emailOrPhone: { label: "Email or Phone", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials) {
          return null;
        }

        const foundUser = users.find(
          (u) =>
            (u.email === credentials.emailOrPhone ||
              u.phone === credentials.emailOrPhone) &&
            u.password === credentials.password,
        );

        if (foundUser) {
          const { password, ...userData } = foundUser;
          return userData;
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.email = token.email;
      }
      return session;
    },
  },
};
