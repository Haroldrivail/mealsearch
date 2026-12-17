export function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] overflow-hidden animate-pulse"
    >
      <div className="aspect-[4/3] w-full bg-[var(--surface-subtle)]" />
      <div className="p-4 space-y-2.5">
        <div className="flex gap-2">
          <div className="h-5 w-16 rounded bg-[var(--surface-subtle)]" />
          <div className="h-5 w-14 rounded bg-[var(--surface-subtle)]" />
        </div>
        <div className="h-5 w-4/5 rounded bg-[var(--surface-subtle)]" />
        <div className="h-4 w-full rounded bg-[var(--surface-subtle)]" />
        <div className="h-4 w-2/3 rounded bg-[var(--surface-subtle)]" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}

export default function SkeletonLoader({ type = 'grid', count = 8 }) {
  if (type === 'card') {
    return <CardSkeleton />;
  }
  return <GridSkeleton count={count} />;
}
