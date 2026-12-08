"use client"

import {useActionState} from "react";
import {updatePostAction} from "@/actions/post";

export default function EditPostForm ({ post }) {

    const updatePost = updatePostAction.bind(null, post.id);

    const [state, formUpdateAction, isPending] = useActionState(updatePost, {
        success: false,
        error: null,
    })

    return (
        <main className="p-4 md:p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">ویرایش پست</h1>

            <form action={formUpdateAction} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="title"
                    defaultValue={post.title}
                    placeholder="عنوان پست"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
                <textarea
                    name="body"
                    placeholder="متن پست"
                    defaultValue={post.body}
                    rows={5}
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50"
                >
                    {isPending ? "در حال ذخیره..." : "آپدیت پست"}
                </button>

                {state.error && <p className="text-red-600 text-sm">{state.error}</p>}

            </form>
        </main>
    );
}