import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  // Session strategy set karein
  session: {
    strategy: "jwt",
  },
  // Login providers define karein
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Aap yahan apne database se bhi check kar sakti hain
        // Filhal production-safe static credentials check:
        const adminEmail = process.env.ADMIN_EMAIL || "admin@electric.com";
        const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

        if (
          credentials?.email === adminEmail &&
          credentials?.password === adminPassword
        ) {
          return {
            id: "1",
            name: "Admin User",
            email: adminEmail,
          };
        }

        // Agar login galat ho to null return karein
        return null;
      },
    }),
  ],
  // Custom pages define karein (taki NextAuth apna purana UI na dikhaye)
  pages: {
    signIn: "/admin/login",
  },
  // Security ke liye secret
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };