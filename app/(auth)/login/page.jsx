import Link from "next/link";
import LoginForm from "@/app/(auth)/login/login-form";

export default async function LoginPage({searchParams}) {

    const {registered} = await searchParams;

    return (
        <div className="flex items-center justify-center px-4 mt-12">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8">

                <h1 className="text-2xl font-bold text-slate-800 text-center mb-8">
                    ورود به حساب کاربری
                </h1>
                <LoginForm registered={registered === "1"}/>

                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                    هنوز حساب ندارید؟{" "}
                    <Link href="/register" className="text-brand underline">
                        ثبتنام کنید
                    </Link>
                </p>
            </div>
        </div>
    )
}