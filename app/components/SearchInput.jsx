"use client"

import {useState, useTransition} from "react";
import {usePathname, useSearchParams, useRouter} from "next/navigation";

export default function SearchInput({ defaultValue = ""}) {

    const [value, setValue] = useState(defaultValue)

    const [isPending, startTransition] = useTransition()
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    function handleSubmit(event) {
        event.preventDefault()

        const params = new URLSearchParams(searchParams.toString())

        if (value) {
            params.set('query', value)
        } else {

            params.delete('query')
        }

        params.set("page", "1")

        startTransition(() => {
            router.push(`${pathname}?${params}`)
        })

    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
            <input
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="جستوجو بر اساس عنوان..."
                className="flex-1 border rounded-lg px-3 py-2"
            />
            <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-brand text-white rounded-lg disabled:opacity-50"
            >
                {isPending ? "در حال جستوجو..." : "جستوجو"}
            </button>
        </form>
    );
}