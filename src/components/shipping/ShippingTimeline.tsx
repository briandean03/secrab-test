import { format } from 'date-fns';
import { ShippingTimeline as Timeline } from '../../types/shipping';
import TimelineNode from './TimelineNode';
import { FaCheckCircle, FaRegCircle, FaTimesCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { IoMdCloseCircle } from 'react-icons/io';

interface Props {
  timeline: Timeline;
}
const statusSteps = [
  { label: 'REQUESTED', completed: false },
  { label: 'ASSIGNED', completed: false },
  { label: 'PICKED UP', completed: false },
  { label: 'AT DEPOT', completed: false },
  { label: 'DELIVERING', completed: false },
  { label: 'DELIVERED', completed: false },
  { label: 'CANCELLED', completed: false },
];


const TimelineSection = ({ timeline }: {   timeline: Timeline }) => {
  const lastTimelineItem = timeline.timeline[timeline.timeline.length - 1];
  const currentIndex = statusSteps.findIndex(step => step.label === lastTimelineItem?.status);

  const updatedSteps = lastTimelineItem?.status === 'CANCELLED'
    ? statusSteps.filter(step => timeline.timeline.some(item => item?.status === step?.label))
    : statusSteps.filter(step => step.label !== 'CANCELLED');

  const finalSteps = updatedSteps.map((step, index) => {
    const timelineItem = timeline.timeline.find(item => item?.status === step?.label);
    return {
      ...step,
      completed: index <= currentIndex,
      date: timelineItem ? timelineItem?.date : null,
    };
  });

  return (
    <div className="flex flex-col md:grid grid-cols-12 text-gray-50">
      {finalSteps.map((step, index) => (
        <div key={index} className="flex md:contents">
          <div className="col-start-2 col-end-4 mr-10 md:mx-auto relative">
            <div className="h-full w-12 flex items-center justify-center">
              <div className={`h-full w-1 ${
                step.completed ? (step.label === 'CANCELLED' ? 'bg-gradient-to-b from-red-400 to-red-600' : 'bg-[#40E0D0]') : 'bg-gray-200 dark:bg-gray-700'
              } pointer-events-none transition-all duration-300`}></div>
            </div>
            <div className={`w-12 h-12 absolute top-1/2 -mt-6 rounded-full shadow flex justify-center items-center ${
              step.completed ? (step.label === 'CANCELLED' ? 'bg-gradient-to-b from-red-400 to-red-600' : 'bg-[#40E0D0]') : 'bg-gray-200 dark:bg-gray-700'
            } transition-all duration-300`}>
              {step.completed ? (
                step.label === 'CANCELLED' ? (
                  <FaTimesCircle className="text-white w-8 h-8" />
                ) : (
                  <FaCheckCircle className="text-white w-8 h-8" />
                )
              ) : (
                <FaRegCircle className="text-gray-400 w-8 h-8" />
              )}
            </div>
          </div>
          <div className={`${
            step.completed
              ? (step.label === 'CANCELLED' ? 'bg-gradient-to-r from-red-400/90 to-red-600/90' : 'bg-gradient-to-r from-[#40E0D0]/90 to-[#20B2AA]/90')
              : 'bg-gray-200 dark:bg-gray-700'
          } col-start-4 col-end-12 py-3 px-4 rounded-xl my-6 mr-auto shadow-md w-full transition-all duration-300 backdrop-blur-sm`}>
            <h3 className={`font-semibold text-lg ${
              step.completed ? 'text-white' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {step.label}
            </h3>
            <p className={`text-sm ${
              step.completed ? 'text-white/90' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {step.date ? format(step.date, 'MMM d, yyyy h:mm a') : ''}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default function ShippingTimeline({ timeline }: Props) {
  console.log("timeline",timeline.state)
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Order Status
          </h2>
          <p className="text-sm text-gray-500">
            Reference: {timeline.trackingNumber}
          </p>
          <p className="text-sm text-gray-500">
            Payment Method: {timeline?.paymentMode}
          </p>
        </div>
        <a
          href={timeline.trackingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#40E0D0] hover:text-[#20B2AA] text-sm font-medium"
        >
          Track Order →
        </a>
      </div>

      {/* {timeline.state === "CANCELLED" ? (
        <div className="container">
          <div className="flex flex-col md:grid grid-cols-12 text-gray-50">
            <div className="flex md:contents">
              <div className="col-start-2 col-end-4 mr-10 md:mx-auto relative">
                <div className="h-full w-12 flex items-center justify-center">
                  <div className="h-full w-1 bg-red-400 pointer-events-none"></div>
                </div>
                <div className="w-12 h-12 flex justify-center items-center absolute top-1/2 -mt-6 rounded-full bg-red-400 shadow text-center">
                  <IoMdCloseCircle className="text-white w-8 h-8" />
                </div>
              </div>
              <div className="bg-gradient-to-r from-red-400/90 to-red-500/90 col-start-4 col-end-12 py-3 px-4 rounded-xl my-6 mr-auto shadow-md w-full backdrop-blur-sm">
                <h3 className="font-semibold text-lg text-white">Cancelled</h3>
                <p className="text-white/90 text-sm">
                  {format(new Date(), 'MMM d, yyyy h:mm a')}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <TimelineSection timeline={timeline} />
      )} */}
      <TimelineSection timeline={timeline} />
    </div>
  );
}