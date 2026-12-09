import Link from "next/link";
import {getPosts} from "@/lib/posts";
import {deletePostAction} from "@/actions/post";
import {auth} from "@/auth";
import SearchInput from "@/app/components/SearchInput";
import Pagination from "@/app/components/Pagination"

export default async function PostsPage( { searchParams } ) {

    const session = await auth();

    const resolvedSearch = await searchParams
    const page = resolvedSearch?.page || 1
    const query = resolvedSearch?.query ?? ""

    const {posts, totalPage, currentPage} = await getPosts({query, page});

    return (
        <main className="p-4 md:p-8">
            <div className="flex items-center justify-between mb-4">

                <SearchInput defaultValue={query} />

                <h1 className="text-2xl font-display text-brand">لیست پستها</h1>
                <Link
                    href="/posts/new"
                    className="px-4 py-2 bg-brand text-white rounded-lg text-sm"
                >
                    + پست جدید
                </Link>
            </div>

            {posts.length === 0 ? (
                <p className="text-gray-500">هنوز پستی وجود ندارد.</p>
            ) : (
                <ul className="flex flex-col gap-3">
                    {posts.map((post) => {
                        const isOwner = post.authorId === Number(session.user.id);
                        const deletePostWithId = deletePostAction.bind(null, post.id);
                        return (
                            <li key={post.id}>
                            <Link
                                href={`/posts/${post.id}`}
                                className="block p-4 rounded-lg bg-white dark:bg-gray-900 shadow hover:shadow-md transition"
                            >
                                <h2 className="font-semibold text-black dark:text-white">
                                    {post.title}
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    نوشتهٔ {post.author?.name ?? "کاربر ناشناس"}
                                </p>
                                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                                    {post.body}
                                </p>
                            </Link>
                            { isOwner && (
                                <>
                                    <form action={deletePostWithId}>
                                        <button type="submit">حذف پست</button>
                                    </form>
                                    <Link href={`/posts/${post.id}/edit`}>ویرایش</Link>
                                </>
                            )}

                        </li>)
                    })}

                    <Pagination currentPage={Number(currentPage)} totalPages={Number(totalPage)}/>
                </ul>
            )}
        </main>
    );
}