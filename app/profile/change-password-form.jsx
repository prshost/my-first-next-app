"use client";

import {useActionState} from "react";
import {changePasswordAction} from "@/actions/auth";

export default function ChangePasswordForm() {

    const [state, formData, isPending] = useActionState(changePasswordAction, {success: false, error: ""});

    return (
        <form action={formData} className="border rounded-lg p-4 space-y-3">

            <div>
                <label htmlFor="oldPassword" className="block text-sm mb-1">
                    رمز عبور فعلی
                </label>
                <input
                    id="oldPassword"
                    name="oldPassword"
                    type="password"
                    autoComplete="current-password"
                    required
                    dir="ltr"
                    className="w-full border rounded-md p-2 dark:bg-gray-900 dark:text-white"
                />
            </div>

            <div>
                <label htmlFor="newPassword" className="block text-sm mb-1">
                    رمز عبور جدید
                </label>
                <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    dir="ltr"
                    className="w-full border rounded-md p-2 dark:bg-gray-900 dark:text-white"
                />
            </div>

            <div>
                <label htmlFor="confirmPassword" className="block text-sm mb-1">
                    تکرار رمز عبور جدید
                </label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    dir="ltr"
                    className="w-full border rounded-md p-2 dark:bg-gray-900 dark:text-white"
                />
            </div>

            {state.error && <p className="text-red-600 text-sm">{state.error}</p>}

            {state.success && (
                <p className="text-green-600 text-sm">
                    رمز عبور شما با موفقیت تغییر کرد.
                </p>
            )}

            <button
                type="submit"
                disabled={isPending}
                className="bg-brand text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
                {isPending ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
            </button>


        </form>
    )
}