"use client"

import {usePathname, useRouter, useSearchParams} from "next/navigation";

export default function pagination({ currentPage, totalPages }) {

    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();

    function goToPage(page) {

        const params = new URLSearchParams(searchParams);

        params.set("page", page);
        router.push(`${pathname}?${params.toString()}`);
    }

    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav className="flex items-center justify-between mt-6">
            <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 py-1 border rounded-lg disabled:opacity-40"
            >
                قبلی
            </button>
            <span className="text-sm text-gray-500 dark:text-gray-400">
        صفحهٔ {currentPage} از {totalPages}
      </span>
            <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 py-1 border rounded-lg disabled:opacity-40"
            >
                بعدی
            </button>
        </nav>
    );
}