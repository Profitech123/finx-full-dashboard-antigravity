import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

// Demo user store - in a real app this would be a DB
const users = [
    {
        id: '1',
        name: 'CEO',
        email: 'ceo@finx.ae',
        password: 'admin', // Demo password
        role: 'admin',
        image: '/avatars/01.png'
    },
    {
        id: '2',
        name: 'Agent',
        email: 'agent@finx.ae',
        password: 'user', // Demo password
        role: 'user',
        image: '/avatars/02.png'
    }
];

async function getUser(email: string) {
    return users.find(user => user.email === email);
}

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(3) })
                    .safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;
                    const user = await getUser(email);

                    if (!user) return null;

                    // In real app use bcrypt.compare here
                    const passwordsMatch = user.password === password;

                    if (passwordsMatch) {
                        const { password, ...userWithoutPassword } = user;
                        return userWithoutPassword;
                    }
                }

                console.log('Invalid credentials');
                return null;
            },
        }),
    ],
});
