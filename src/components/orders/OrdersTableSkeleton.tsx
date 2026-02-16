export default function OrdersTableSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-12 bg-gray-200 rounded mb-4" />
      {[...Array(3)].map((_, i) => (
        <div key={i} className="mb-4">
          <div className="h-20 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
}