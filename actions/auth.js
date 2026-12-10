"use server";

import {auth, signIn, signOut} from "@/auth";
import bcrypt from "bcryptjs";
import {changePassword, createUser, findUserByEmail, findUserById, updateUser} from "@/lib/users";
import {redirect} from "next/navigation";
import {AuthError} from "next-auth";
import {revalidatePath} from "next/cache";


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

export async function updateUserAction(prevState, formData) {

    const session = await auth();

    if (!session?.user) {
        throw new Error("برای ویرایش پروفایل باید وارد حساب کاربری خود شوید.");
    }

    const name = formData.get("name");

    if (!name) {
        throw new Error("نام نمایشی نمیتواند خالی باشد.");
    }

    await updateUser(Number(session?.user.id), {name})

    revalidatePath("/profile")

    return { success: true, error: "آپدیت با موفقیت انجام شد", name}
}

export async function changePasswordAction(prevState, formData) {

    const session = await auth();

    if (!session?.user) {

        return { success: false, error: "لطفا ابتدا وارد حسای کاربری خود شوید!"}
    }

    const newPassword = formData.get("newPassword");
    const confirmPassword = formData.get("confirmPassword");
    const oldPassword = formData.get("oldPassword");

    if (!newPassword || !confirmPassword || !oldPassword) {

        return { success: false, error: "لطفاً همهٔ فیلدها را پر کنید." };
    }

    if ( newPassword !== confirmPassword ) {

        return { success: false, error: "رمز عبور جدید و تکرار آن یکسان نیستند." };
    }

    if ( newPassword === oldPassword ) {

        return { success: false, error: "رمز عبور جدید باید با رمز فعلی متفاوت باشد.", };
    }

    const user = await findUserById(session?.user.id);

    if (!user) {
        return { success: false, error: "حساب کاربری پیدا نشد." };
    }

    const isValidPassword = await bcrypt.compare(oldPassword, user.password);

    if (!isValidPassword) {

        return { success: false, error: "رمز عبور فعلی نادرست است." };
    }

    const hashPassword = await bcrypt.hash(newPassword, 10);

    try {

        await changePassword(session?.user.id, hashPassword);
    } catch (error) {
        console.log(error)
        return { success: false, error: "مشکلی در تغییر رمز عبور پیش آمد. لطفاً دوباره تلاش کنید." };
    }

    return { success: true, error: null };
}