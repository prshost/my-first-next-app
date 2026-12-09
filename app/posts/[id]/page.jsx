import Link from "next/link";
import { notFound } from "next/navigation";
import {getPostById, getPosts} from "@/lib/posts";

export async function generateStaticParams() {
    const {posts} = await getPosts();
    return posts.map((post) => ({ id: post.id.toString() }));
}

export default async function PostPage({ params }) {
    const { id } = await params;
    const post = await getPostById(id);

    if (!post) {
        notFound();
    }

    return (
        <main className="p-4 md:p-8 max-w-2xl mx-auto">
            <Link href="/posts" className="text-brand text-sm hover:underline">
                → بازگشت به لیست پستها
            </Link>

            <article className="mt-4 p-6 rounded-lg bg-white dark:bg-gray-900 shadow">
                <h1 className="text-2xl font-display text-black dark:text-white mb-2">
                    {post.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    نوشتهٔ {post.author?.name ?? "کاربر ناشناس"}
                </p>
                <time className="block text-xs text-gray-500 mb-4">
                    {new Date(post.createdAt).toLocaleDateString("fa-IR")}
                </time>
                <p className="text-gray-700 dark:text-gray-300 leading-loose">
                    {post.body}
                </p>
            </article>
        </main>
    );
}