"use client"

import { uploadAvatarAction } from "@/actions/auth"
import { useActionState, useState } from "react"

const initialState = {
    success: false,
    error: null,
    avatarUrl: null
} 

export default function AvatarUploadForm() {

    const [state, formAction, isPending] = useActionState(uploadAvatarAction,initialState);
    const [clientError, setClientError] = useState(null)
    const MAX_AVATAR_SIZE = 2 * 1024 * 1024;


    function handleFileChange(event) {

        const file = event.target.files[0]

        if( file.size > MAX_AVATAR_SIZE ) {
            setClientError("حجم تصویر نباید بیشتر از ۲ مگابایت باشد.")
            event.target.value = ""
            return
        }

        setClientError(null);

    }

    const errorMessage = clientError ?? state?.error

    return (
        <form action={formAction} className="border rounded-lg p-4 space-y-3">
            <div>
        <label htmlFor="avatar" className="block text-sm mb-1">
          انتخاب تصویر پروفایل
        </label>

        <input 
        type="file" 
        name="avatar" 
        id="avatar" 
        accept="image/png,image/jpeg,image/webp"
        required
        className="w-full text-sm file:ml-3 file:px-3 file:py-1 file:rounded-md file:border-0 file:bg-brand file:text-white"
        onChange={handleFileChange}
        />
        </div>

        {errorMessage && <p className="text-red-600 text-sm">{errorMessage}</p>}

        {state?.success && !clientError && (
        <p className="text-green-600 text-sm">
          تصویر پروفایل شما با موفقیت بهروز شد.
        </p>
      )}

        <button
        type="submit"
        disabled={isPending}
        className="bg-brand text-white px-4 py-2 rounded-md disabled:opacity-50"
      >
        {isPending ? "در حال آپلود..." : "آپلود تصویر"}
      </button>

        </form>
    )
}