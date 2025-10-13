import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      id: string;
      email?: string | null;
      role?: "ADMIN" | "CUSTOMER";
    };
  }

  interface User {
    role: "ADMIN" | "CUSTOMER";
    passwordHash?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "ADMIN" | "CUSTOMER";
  }
}
