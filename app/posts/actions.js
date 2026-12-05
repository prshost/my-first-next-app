"use server";

import { revalidatePath } from "next/cache";
import {addPost} from "../../lib/posts";


export async function createPost(prevState, formData) {
    const title = formData.get("title")?.toString().trim();
    const body = formData.get("body")?.toString().trim();

    if (!title || title.length < 3) {
        return { success: false, error: "عنوان باید حداقل ۳ کاراکتر باشد.", postId: null };
    }

    if (!body) {
        return { success: false, error: "متن پست نمیتواند خالی باشد.", postId: null };
    }

    const newPost = await addPost({ title, body });

    revalidatePath("/posts");

    return { success: true, error: null, postId: newPost.id };
}