import { DefaultSession, DefaultUser } from "next-auth";
import { DefaultJWT } from "next-auth/jwt";
import { AdminUser } from ".";

declare module "next-auth" {
  interface User extends AdminUser {
    accessToken: string;
  }
  interface Session {
    user: AdminUser;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    user: AdminUser;
    accessToken: string;
  }
}
