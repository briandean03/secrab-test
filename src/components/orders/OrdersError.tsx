import { LuTriangleAlert  } from 'react-icons/lu';

interface Props {
  message: string;
  onRetry?: () => void;
}

export default function OrdersError({ message, onRetry }: Props) {
  return (
    <div className="text-center py-12">
      <LuTriangleAlert  className="mx-auto h-12 w-12 text-red-500" />
      <h3 className="mt-2 text-sm font-medium text-gray-900">Error Loading Orders</h3>
      <p className="mt-1 text-sm text-red-500">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 text-sm text-indigo-600 hover:text-indigo-500"
        >
          Try Again
        </button>
      )}
    </div>
  );
}