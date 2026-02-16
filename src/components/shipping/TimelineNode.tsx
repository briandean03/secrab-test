import { LuCheck, LuCircleX, LuClock, LuMapPin, LuPackage, LuTruck } from 'react-icons/lu';
import { ShippingStatus } from '../../types/shipping';
import { format } from 'date-fns';


interface Props {
  status: ShippingStatus;
  isLast: boolean;
}

export default function TimelineNode({ status, isLast }: Props) {
  const getStatusIcon = () => {
    switch (status.code) {
      case 'delivered':
        return <LuCheck className="h-5 w-5 text-green-500" />;
      case 'in_transit':
        return <LuTruck className="h-5 w-5 text-blue-500" />;
      case 'pending':
        return <LuClock className="h-5 w-5 text-gray-500" />;
      case 'exception':
        return <LuCircleX  className="h-5 w-5 text-red-500" />;
      default:
        return <LuPackage className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="flex items-start">
      <div className="flex-shrink-0">
        <div className="relative">
          <div className="h-8 w-8 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center">
            {getStatusIcon()}
          </div>
          {!isLast && (
            <div className="absolute top-8 left-1/2 -ml-px h-full w-0.5 bg-gray-300" />
          )}
        </div>
      </div>
      <div className="ml-4 min-w-0 flex-1 pt-1.5 pb-5">
        <div className="font-medium text-gray-900">
          {status.label}
        </div>
        <div className="text-sm text-gray-500">
          {format(new Date(status.timestamp), 'MMM d, yyyy h:mm a')}
        </div>
        {status.description && (
          <p className="mt-1 text-sm text-gray-600">{status.description}</p>
        )}
        {status.location && (
          <div className="mt-1 text-sm text-gray-600 flex items-center">
            <LuMapPin className="h-4 w-4 mr-1" />
            {status.location}
          </div>
        )}
      </div>
    </div>
  );
}