export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-12 h-12 rounded-full border-4 border-[#40E0D0] border-t-transparent animate-spin" />
      <p className="mt-4 text-gray-900 dark:text-white font-medium">Loading...</p>
    </div>
  );
}