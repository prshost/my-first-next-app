"use client"

import {useActionState} from "react";
import {updateUserAction} from "@/actions/auth";


export default function ProfileEditForm({currentName}) {

    const [state, formData, isPending] = useActionState(updateUserAction,{ success: false, error: false, name: currentName });

    return (
        <form action={formData} className="border rounded-lg p-4 space-y-3">

            <div>
                <label htmlFor="name" className="block text-sm mb-1">
                    نام نمایشی
                </label>

                <input
                    id="name"
                    name="name"
                    type="text"
                    defaultValue={currentName ?? ""}
                    className="w-full border rounded-md p-2"
                    required
                />
            </div>
            <button
                type="submit"
                disabled={isPending}
                className="bg-brand text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
                {isPending ? "در حال ذخیره..." : "ذخیرهٔ تغییرات"}
            </button>

        <p className={ state.success === true ? "text-green-600 text-sm" : "text-red-600 text-sm" }>
            {state.error}
        </p>

        </form>
    )
}