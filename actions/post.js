"use server";

import { revalidatePath } from "next/cache";
import {addPost, deletePost, updatePost,getPostById} from "@/lib/posts";
import {redirect} from "next/navigation";
import {auth} from "@/auth";


export async function createPost(prevState, formData) {
    const session = await auth();
    const title = formData.get("title")?.toString().trim();
    const body = formData.get("body")?.toString().trim();

    if (!session?.user?.id) {
        return { error: "برای ساخت پست باید وارد حساب کاربری خود شوید." };
    }

    if (!title || title.length < 3) {
        return { success: false, error: "عنوان باید حداقل ۳ کاراکتر باشد.", postId: null };
    }

    if (!body) {
        return { success: false, error: "متن پست نمیتواند خالی باشد.", postId: null };
    }

    const newPost = await addPost({ title, body, authorId: Number(session?.user?.id) });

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

    const existingPost = await getPostById(id);

    if ( !existingPost ) {

        return { error: "پست مورد نظر پیدا نشد." };
    }

    if ( existingPost.authorId !== Number(session?.user?.id) ) {

        return { error: "شما اجازهٔ ویرایش این پست را ندارید." };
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

    const existingPost = await getPostById(id);

    if ( !existingPost ) {

        return { error: "پست مورد نظر پیدا نشد." };
    }

    if ( existingPost.authorId !== Number(session?.user?.id ) ) {

        return { error: "شما اجازهٔ حذف این پست را ندارید." };
    }

    await deletePost(id);

    revalidatePath("/posts");

    redirect('/posts');
}