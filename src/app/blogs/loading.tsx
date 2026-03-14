function CardSkeleton() {
    return (
        <div className="rounded-[24px] border bg-neutral-50 dark:bg-neutral-800 p-2 shadow-sm">
            <div className="h-[320px] w-full rounded-[20px] bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="mt-2 px-1 h-5 w-3/4 rounded bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="mt-2 px-1 pb-2 h-4 w-1/3 rounded bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
        </div>
    );
}

export default function BlogsLoading() {
    return (
        <div className="mt-10 text-left min-h-screen">
            <div className="h-12 w-40 rounded bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="mt-3 h-4 w-80 rounded bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="mt-2 h-4 w-64 rounded bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="my-5 border" />
            <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
            </div>
        </div>
    );
}
