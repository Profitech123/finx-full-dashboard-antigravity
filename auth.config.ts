import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith('/dashboard') || nextUrl.pathname === '/';
            const isOnDeals = nextUrl.pathname.startsWith('/deals');
            const isOnTasks = nextUrl.pathname.startsWith('/tasks');
            const isOnLeads = nextUrl.pathname.startsWith('/contacts/leads');

            const isProtected = isOnDashboard || isOnDeals || isOnTasks || isOnLeads;

            if (isProtected) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
                // Redirect authenticated users to dashboard if they visit login page
                if (nextUrl.pathname.startsWith('/login')) {
                    return Response.redirect(new URL('/', nextUrl));
                }
            }
            return true;
        },
        // Add user role to the session
        async session({ session, token }) {
            if (token.role && session.user) {
                session.user.role = token.role as string;
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
    },
    providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
