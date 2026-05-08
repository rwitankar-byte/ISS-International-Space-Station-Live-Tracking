export function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-md border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="h-40 rounded-md bg-gray-200 dark:bg-gray-800" />
      <div className="mt-4 h-5 w-24 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="mt-4 h-6 w-full rounded bg-gray-200 dark:bg-gray-800" />
      <div className="mt-2 h-6 w-4/5 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="mt-4 h-16 w-full rounded bg-gray-200 dark:bg-gray-800" />
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="animate-pulse rounded-md border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="mt-3 h-7 w-32 rounded bg-gray-200 dark:bg-gray-800" />
    </div>
  );
}
