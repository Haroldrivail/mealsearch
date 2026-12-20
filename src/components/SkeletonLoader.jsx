export function CardSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="aspect-[4/3] w-full rounded-[2px] bg-[var(--surface-subtle)]" />
      <div className="pt-3.5 space-y-2">
        <div className="h-3.5 w-28 rounded-[2px] bg-[var(--surface-subtle)]" />
        <div className="h-5 w-4/5 rounded-[2px] bg-[var(--surface-subtle)]" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}

export default function SkeletonLoader({ type = 'grid', count = 6 }) {
  if (type === 'card') {
    return <CardSkeleton />;
  }
  return <GridSkeleton count={count} />;
}
