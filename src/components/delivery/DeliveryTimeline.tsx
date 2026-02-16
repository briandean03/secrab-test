import { format } from 'date-fns';
import {
  LuPackage,
  LuTruck,
  LuCheck,
  LuX,
  LuClock,
  LuRepeat,
  LuFileText,
} from 'react-icons/lu';
import { DeliveryOrder, DeliveryStatus } from '../../types/delivery';
import { IoMdWarning } from 'react-icons/io';
interface Props {
  order: DeliveryOrder;
}

const statusIcons: Record<DeliveryStatus, React.ElementType> = {
  PENDING: LuClock,
  CONFIRMED: LuCheck,
  AT_DEPOT: LuPackage,
  DELIVERING: LuTruck,
  ATTEMPTED: IoMdWarning,
  DELIVERED: LuCheck,
  CANCELLED: LuX,
  PAYMENT_CHANGE: LuRepeat,
  ORDER_UPDATE: LuFileText
};

const statusColors: Record<DeliveryStatus, string> = {
  PENDING: 'text-gray-500',
  CONFIRMED: 'text-blue-500',
  AT_DEPOT: 'text-purple-500',
  DELIVERING: 'text-yellow-500',
  ATTEMPTED: 'text-orange-500',
  DELIVERED: 'text-green-500',
  CANCELLED: 'text-red-500',
  PAYMENT_CHANGE: 'text-indigo-500',
  ORDER_UPDATE: 'text-teal-500'
};

export default function DeliveryTimeline({ order }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Order Status
          </h2>
          <p className="text-sm text-gray-500">
            Reference: {order.reference}
          </p>
        </div>
        <a
          href={order.trackingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#40E0D0] hover:text-[#20B2AA] text-sm font-medium"
        >
          Track Order →
        </a>
      </div>

      <div className="space-y-8">
        {order.timeline.map((event, index) => (
          <div key={index} className="relative">
            {index !== order.timeline.length - 1 && (
              <div className="absolute top-8 left-4 -bottom-8 w-0.5 bg-gray-200 dark:bg-gray-700" />
            )}
            <div className="relative flex items-start">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${statusColors[event.event]} bg-opacity-10`}>
                {React.createElement(statusIcons[event.event], {
                  className: `h-5 w-5 ${statusColors[event.event]}`,
                })}
              </div>
              <div className="ml-4 min-w-0 flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {event.event.replace(/_/g, ' ')}
                </div>
                <div className="mt-0.5 text-xs text-gray-500">
                  {format(new Date(event.date), 'MMM d, yyyy h:mm a')}
                </div>
                {event.comment && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {event.comment}
                  </p>
                )}
                {event.orderUpdates && event.orderUpdates.length > 0 && (
                  <ul className="mt-1 space-y-1">
                    {event.orderUpdates.map((update, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                        <span className="w-1 h-1 rounded-full bg-gray-400 mr-2" />
                        {update}
                      </li>
                    ))}
                  </ul>
                )}
                {event.failedAttempt && event.failedAttempt > 0 && (
                  <div className="mt-1 text-sm text-red-500">
                    Failed Attempt #{event.failedAttempt}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
        <div className="mt-6 border-t pt-6">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            Expected Delivery Time
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {format(new Date(order.timing.expectedDropDateStart), 'h:mm a')} - {' '}
            {format(new Date(order.timing.expectedDropDateEnd), 'h:mm a')}
            {' on '}
            {format(new Date(order.timing.expectedDropDateStart), 'MMMM d, yyyy')}
          </div>
        </div>
      )}
    </div>
  );
}