export default function Loading() {
    return (
        <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-brand"></div>

                <h1 className="font-display text-brand text-2xl">
                    در حال دریافت مقالات...
                </h1>
            </div>
        </div>
    );
}
