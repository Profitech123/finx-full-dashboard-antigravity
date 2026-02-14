
declare module "next-auth" {
    interface User {
        role?: string;
    }
    interface Session {
        user: {
            role?: string;
        } & import("next-auth").DefaultSession["user"];
    }
}

import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** OpenID ID Token */
        role?: string
    }
}
