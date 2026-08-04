import { Skeleton } from './Skeleton';

export const SkeletonProjectItem = () => {
    return (
        <div className="flex flex-1 flex-col items-center gap-3 rounded-2xl border-2 border-black p-2 dark:border-white">
            <Skeleton className="min-h-4 w-full animate-pulse self-center bg-gray-700" />

            <Skeleton className="min-h-8 w-full animate-pulse self-center bg-gray-700" />
            <Skeleton className="min-h-4 w-full animate-pulse self-center bg-gray-700" />

            <div className="flex w-full justify-between px-2">
                <Skeleton className="min-h-4 w-2/6 animate-pulse self-center bg-gray-700" />
                <Skeleton className="min-h-4 w-2/6 animate-pulse self-center bg-gray-700" />
            </div>
        </div>
    );
};
