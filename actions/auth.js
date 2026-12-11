"use server";

import {auth, signIn, signOut} from "@/auth";
import bcrypt from "bcryptjs";
import {changePassword, createUser, findUserByEmail, findUserById, updateUser, updateUserAvatar} from "@/lib/users";
import {redirect} from "next/navigation";
import {AuthError} from "next-auth";
import {revalidatePath} from "next/cache";
import path from "path";
import { mkdir, unlink, writeFile } from "fs/promises";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

const ALLOWED_AVATAR_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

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


function hasValidImageSignature(bytes, mimeType) {
  if (mimeType === "image/jpeg") {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  if (mimeType === "image/png") {
    return (
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }

  if (mimeType === "image/webp") {
    // ساختار WebP: «RIFF» در بایتهای ۰ تا ۳ و «WEBP» در بایتهای ۸ تا ۱۱
    const riff = String.fromCharCode(...bytes.slice(0, 4));
    const webp = String.fromCharCode(...bytes.slice(8, 12));
    return riff === "RIFF" && webp === "WEBP";
  }

  return false;
}

async function removeOldAvatar(avatarUrl) {
  if (!avatarUrl?.startsWith("/uploads/")) {
    return;
  }

  const filePath = path.join(process.cwd(), "public", avatarUrl);

  // جلوگیری از حذف فایلی خارج از پوشهٔ uploads
  if (!filePath.startsWith(UPLOADS_DIR)) {
    return;
  }

  try {
    await unlink(filePath);
  } catch {
    // اگر فایل قبلاً حذف شده باشد، مشکلی نیست
  }
}

export async function uploadAvatarAction(prevState, formData) {

    const session = await auth()

    if (!session?.user?.id) {
    return {
      success: false,
      error: "برای آپلود تصویر پروفایل باید وارد حساب کاربری خود شوید.",
      avatarUrl: null,
    };
  }

    const file = formData.get("avatar");

    if(!file || typeof file === "string" || file.size === 0) {
        return {
      success: false,
      error: "لطفاً یک تصویر انتخاب کنید.",
      avatarUrl: null,
    };
    }

    if (file.size > MAX_AVATAR_SIZE) {
    return {
      success: false,
      error: "حجم تصویر نباید بیشتر از ۲ مگابایت باشد.",
      avatarUrl: null,
    };
  }


   const extension = ALLOWED_AVATAR_TYPES[file.type];

   if (!extension) {
    return {
      success: false,
      error: "فقط فرمتهای JPG، PNG و WebP پذیرفته میشوند.",
      avatarUrl: null,
    };
  }

  const bytes = new Uint8Array( await file.arrayBuffer())

  if (!hasValidImageSignature(bytes, file.type)) {
    return {
      success: false,
      error: "محتوای فایل با یک تصویر معتبر مطابقت ندارد.",
      avatarUrl: null,
    };
  }

  const fileName = `avatar-${session?.user?.id}-${Date.now()}.${extension}`
  
  const filePath = path.join(UPLOADS_DIR, fileName);

  const avatarUrl = `/uploads/${fileName}`

  const currentUser = await findUserById(session.user.id);
  const previousAvatarUrl = currentUser?.avatarUrl ?? null;

  try {
    await mkdir(UPLOADS_DIR, { recursive: true });
    await writeFile(filePath, bytes)
    await updateUserAvatar(session?.user?.id, avatarUrl)
  } catch (error) {
    return {
      success: false,
      error: "مشکلی در ذخیرهٔ تصویر پیش آمد. لطفاً دوباره تلاش کنید.",
      avatarUrl: null,
    };
  }

  await removeOldAvatar(previousAvatarUrl);

  revalidatePath("/profile");

  return { success: true, error: null, avatarUrl };
    
}