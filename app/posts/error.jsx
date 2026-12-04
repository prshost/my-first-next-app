"use client";

export default function Error({ error, reset }) {
    return (
        <div className="flex flex-col items-center justify-center p-8 text-center">
            <p className="text-red-600">
                مشکلی در دریافت داده‌ها پیش آمد.
            </p>

            <button
                onClick={() => reset()}
                className="mt-4 rounded-lg bg-brand px-4 py-2 text-white transition hover:bg-brand-dark"
            >
                تلاش دوباره
            </button>
        </div>
    );
}