"use server";

import { revalidatePath } from "next/cache";
import {addPost, deletePost, updatePost} from "@/lib/posts";
import {redirect} from "next/navigation";
import {auth} from "@/auth";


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

export async function updatePostAction(id, prevState, formData) {

    const session = await auth();

    if (!session) {
        return { success: false, error: "برای ویرایش پست باید وارد حساب کاربری خود شوید." };
    }

    const title = formData.get("title")?.toString().trim();
    const body = formData.get("body")?.toString().trim();

    if (!title || title.length < 3) {
        return { success: false, error: "عنوان باید حداقل ۳ کاراکتر باشد."};
    }

    if (!body) {
        return { success: false, error: "متن پست نمیتواند خالی باشد."};
    }

    await updatePost(id, {title, body})

    revalidatePath("/posts");

    revalidatePath(`/posts/${id}`);

    redirect(`/posts/${id}`);
}

export async function deletePostAction(id) {

    const session = await auth();

    if (!session) {
        redirect("/login");
    }

    await deletePost(id);

    revalidatePath("/posts");

    redirect('/posts');
}