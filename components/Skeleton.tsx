export default function Skeleton({ type = 'card' }: { type?: 'card' | 'hero' | 'detail' }) {
  if (type === 'hero') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1,2,3].map(i => (
          <div key={i} className="h-80 rounded-2xl skeleton" />
        ))}
      </div>
    );
  }
  if (type === 'detail') {
    return (
      <div className="flex gap-6 animate-pulse">
        <div className="w-48 h-72 skeleton rounded-xl" />
        <div className="flex-1 space-y-3">
          <div className="h-6 w-3/4 skeleton rounded" />
          <div className="h-4 w-1/4 skeleton rounded" />
          <div className="h-4 w-full skeleton rounded" />
          <div className="h-4 w-2/3 skeleton rounded" />
        </div>
      </div>
    );
  }
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] skeleton rounded-xl" />
      <div className="mt-3 space-y-2">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-3 skeleton rounded w-1/2" />
      </div>
    </div>
  );
}
