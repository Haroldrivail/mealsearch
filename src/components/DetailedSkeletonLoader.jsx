export function IngredientDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="pb-6 border-b border-[var(--border)] animate-pulse"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-36 sm:w-44 aspect-square rounded-[2px] bg-[var(--surface-subtle)] shrink-0" />
        <div className="flex-1 w-full space-y-3">
          <div className="h-4 w-28 rounded-[2px] bg-[var(--surface-subtle)]" />
          <div className="h-7 w-48 rounded-[2px] bg-[var(--surface-subtle)]" />
          <div className="h-4 w-full rounded-[2px] bg-[var(--surface-subtle)]" />
          <div className="h-4 w-5/6 rounded-[2px] bg-[var(--surface-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export function CategoryDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="pb-6 border-b border-[var(--border)] animate-pulse"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-32 aspect-[4/3] rounded-[2px] bg-[var(--surface-subtle)] shrink-0" />
        <div className="flex-1 w-full space-y-2.5">
          <div className="h-6 w-40 rounded-[2px] bg-[var(--surface-subtle)]" />
          <div className="h-4 w-full rounded-[2px] bg-[var(--surface-subtle)]" />
          <div className="h-4 w-4/5 rounded-[2px] bg-[var(--surface-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export default function DetailedSkeletonLoader({ type = 'ingredient' }) {
  return type === 'category' ? <CategoryDetailSkeleton /> : <IngredientDetailSkeleton />;
}
