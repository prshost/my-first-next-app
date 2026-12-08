"use client"
import {useActionState} from "react";
import {loginAction} from "@/actions/auth";

export default function LoginForm({registered}) {

    const [state, formData, isPending] = useActionState(loginAction, {error: null});

    return (


        <form action={formData} className="space-y-5">

            {registered && !state.error && (
                <p className="text-green-600 text-sm">
                    حساب شما با موفقیت ساخته شد. حالا وارد شوید.
                </p>
            )}

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    ایمیل
                </label>

                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@email.com"
                    className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                    رمز عبور
                </label>

                <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    placeholder="رمز عبور خود را وارد کنید"
                    className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />

            </div>

            {state.error && <p className="text-red-600 text-sm">{state.error}</p>}

            <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50"
            >
                {isPending ? "در حال ورود..." : "ورود"}
            </button>

        </form>

    )
}