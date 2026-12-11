import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {authConfig} from "@/auth.config";
import {findUserByEmail} from "@/lib/users";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            credentials: {
                email: { label: "ایمیل", type: "email" },
                password: { label: "رمز عبور", type: "password" },
            },
            async authorize(credentials) {

                const email = credentials?.email?.toString().trim().toLowerCase();
                const password = credentials?.password.toString();

                if (!email || !password) return null;

                const user = await findUserByEmail(email);

                if ( !user ) return null;

                const isPasswordValid = await bcrypt.compare(password, user.password);

                if ( !isPasswordValid ) return null;

                return { 
                    id: user.id.toString(), 
                    name: user.name, 
                    email: user.email,
                    image: user.avatarUrl ?? null,
                };

            },
        }),
    ]
});