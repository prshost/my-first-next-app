"use client";

import { useActionState } from "react";
import Link from "next/link";
import {createPost} from "@/actions/post";

export default function NewPostPage() {
    const [state, formAction, isPending] = useActionState(createPost, {
        success: false,
        error: null,
        postId: null,
    });

    return (
        <main className="p-4 md:p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">نوشتن پست جدید</h1>

            <form action={formAction} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="title"
                    placeholder="عنوان پست"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
                <textarea
                    name="body"
                    placeholder="متن پست"
                    rows={5}
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50"
                >
                    {isPending ? "در حال ذخیره..." : "انتشار پست"}
                </button>

                {state.error && <p className="text-red-600 text-sm">{state.error}</p>}

                {state.success && (
                    <p className="text-green-600 text-sm">
                        پست با موفقیت ذخیره شد!{" "}
                        <Link href={`/posts/${state.postId}`} className="underline">
                            مشاهده پست
                        </Link>
                    </p>
                )}
            </form>
        </main>
    );
}