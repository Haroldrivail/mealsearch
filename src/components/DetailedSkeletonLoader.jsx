export function IngredientDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 animate-pulse"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-36 sm:w-44 aspect-square rounded-lg bg-[var(--surface-subtle)] shrink-0" />
        <div className="flex-1 w-full space-y-3">
          <div className="h-4 w-28 rounded bg-[var(--surface-subtle)]" />
          <div className="h-7 w-48 rounded bg-[var(--surface-subtle)]" />
          <div className="h-4 w-full rounded bg-[var(--surface-subtle)]" />
          <div className="h-4 w-5/6 rounded bg-[var(--surface-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export function CategoryDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 animate-pulse"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-32 aspect-[4/3] rounded-lg bg-[var(--surface-subtle)] shrink-0" />
        <div className="flex-1 w-full space-y-2.5">
          <div className="h-6 w-40 rounded bg-[var(--surface-subtle)]" />
          <div className="h-4 w-full rounded bg-[var(--surface-subtle)]" />
          <div className="h-4 w-4/5 rounded bg-[var(--surface-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export default function DetailedSkeletonLoader({ type = 'ingredient' }) {
  return type === 'category' ? <CategoryDetailSkeleton /> : <IngredientDetailSkeleton />;
}
