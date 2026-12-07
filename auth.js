import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "ایمیل", type: "email" },
                password: { label: "رمز عبور", type: "password" },
            },
            async authorize(credentials) {
                // در یک پروژه واقعی، اینجا باید کاربر را در دیتابیس جستجو کرده
                // و رمز عبور هششده را مقایسه کنید.
                if (
                    credentials.email === "cajesaabz@gmail.com" &&
                    credentials.password === "1234"
                ) {
                    return { id: "1", name: "مدیر سایت", email: credentials.email };
                }
                return null;
            },
        }),
    ],
    pages: {
        signIn: "/login",
    },
});