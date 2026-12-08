import RegisterForm from "@/app/(auth)/register/register-form";
import {redirect} from "next/navigation";
import {auth} from "@/auth";
import Link from "next/link";

export default async function RegisterPage() {

    const session= await auth();

    if ( session ) {

        return redirect("/posts");
    }

    return (
        <main className="p-4 md:p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">ساخت حساب کاربری</h1>
            <RegisterForm />
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                قبلاً ثبتنام کردهاید؟{" "}
                <Link href="/login" className="text-brand underline">
                    وارد شوید
                </Link>
            </p>
        </main>
    )
}