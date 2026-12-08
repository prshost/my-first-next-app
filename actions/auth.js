"use server";

import {signIn, signOut} from "@/auth";
import bcrypt from "bcryptjs";
import {createUser, findUserByEmail} from "@/lib/users";
import {redirect} from "next/navigation";
import {AuthError} from "next-auth";


export async function loginAction(prevState, formData) {

    const email = formData.get("email").toString().trim().toLowerCase();
    const password = formData.get("password").toString();

    if (!email || !password) {

        return { error: "Invalid email or password" };
    }

    try {
        await signIn('credentials',{
            email,
            password,
            redirectTo: "/posts",
        })
    } catch (error) {

        if ( error instanceof AuthError ) {

            return { error: "ایمیل یا رمز عبور نادرست است." };
        }

        return error;
    }

}
export async function registerAction(prevState, formData) {

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim().toLowerCase();
    const password = formData.get("password")?.toString() ?? "";
    const confirmPassword = formData.get("confirmPassword")?.toString() ?? "";

    if ( !name || name.length < 3 ) {

        return { error: "نام باید حداقل ۳ کاراکتر باشد." };
    }

    if (!email || !EMAIL_REGEX.test(email)) {
        return { error: "لطفاً یک ایمیل معتبر وارد کنید." };
    }

    if (password.length < 4) {
        return { error: "رمز عبور باید حداقل ۴ کاراکتر باشد." };
    }

    if (password !== confirmPassword) {
        return { error: "رمز عبور و تکرار آن یکسان نیستند." };
    }

    const existingUser = await findUserByEmail(email)

    if (existingUser) {
        return { error: "این ایمیل قبلاً ثبت شده است." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {

        await createUser({name, email, password: hashedPassword});
    } catch (error) {

        if ( error.code === "p2002" ) {
            return { error: "این ایمیل قبلاً ثبت شده است." };
        }

        return { error: "مشکلی در ثبتنام پیش آمد. لطفاً دوباره تلاش کنید." };
    }

    redirect("/login?registered=1");

}

export async function logoutAction() {
    await signOut({
        redirectTo: "/",
    });
}