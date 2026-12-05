import Link from "next/link";

export default function PostNotFound() {
    return (
        <main className="p-8 text-center">
            <h1 className="text-2xl font-display text-brand mb-2">پست پیدا نشد</h1>
            <p className="text-gray-600 mb-4">
                پستی که دنبالش هستید وجود ندارد یا حذف شده است.
            </p>
            <Link href="/posts" className="px-4 py-2 bg-brand text-white rounded-lg">
                بازگشت به لیست پستها
            </Link>
        </main>
    );
}