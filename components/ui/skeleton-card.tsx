export function SkeletonCard() {
  return (
    <div className="glass-panel rounded-[28px] p-4">
      <div className="aspect-[4/5] animate-pulse rounded-[22px] bg-white/10" />
      <div className="mt-4 space-y-3">
        <div className="h-3 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="h-4 w-40 animate-pulse rounded-full bg-white/10" />
        <div className="h-4 w-20 animate-pulse rounded-full bg-white/10" />
      </div>
    </div>
  );
}
