
export const metadata = {
    title: "مقالات",
    description: "وبلاگ تخصوصی در زمین برنامه نویسی",
}
export default async function PostsPage() {

    const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=10"
    );

    if ( !res.ok ) throw new Error("دریافت پست‌ها ناموفق بود");

    const posts = await res.json();

    return (
        <main className="p-4 md:p-8 dark:bg-gray-800 max-w-5xl mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">
                لیست پست‌ها
            </h1>

            <ul className="flex flex-col gap-3">
                {posts.map((post) => (
                    <li
                        key={post.id}
                        className="p-4 rounded-lg dark:bg-gray-800 shadow"
                    >
                        <h2 className="font-semibold dark:text-white">
                            {post.title}
                        </h2>
                        <p className="dark:text-gray-300 text-sm">
                            {post.body}
                        </p>
                    </li>
                ))}
            </ul>
        </main>
    );
}