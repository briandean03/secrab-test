import { LuLoader2 } from 'react-icons/lu';

export default function LoadingOverlay() {
  return (
    <div className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full border-4 border-[#40E0D0] border-t-transparent animate-spin" />
        <p className="mt-4 text-gray-900 dark:text-white font-medium">Processing payment...</p>
      </div>
    </div>
  );
}