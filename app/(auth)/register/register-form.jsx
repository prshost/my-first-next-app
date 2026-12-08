"use client";

import {useActionState} from "react";
import {registerAction} from "@/actions/auth";

export default function RegisterForm() {

    const [state, formAction, isPending] = useActionState(registerAction, {
        error: null,
    });


    return (
        <form action={formAction} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <label htmlFor="name">نام</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="email">ایمیل</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    dir="ltr"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="password">رمز عبور</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    minLength={4}
                    dir="ltr"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="confirmPassword">تکرار رمز عبور</label>
                <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    minLength={4}
                    dir="ltr"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
            </div>

            {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}

            <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50"
            >
                {isPending ? "در حال ساخت حساب..." : "ثبتنام"}
            </button>
        </form>
    )
}