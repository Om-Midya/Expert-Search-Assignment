/**
 * LoadingSpinner component displays a loading animation
 */
export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16">
        {/* Outer spinning ring */}
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-200 rounded-full"></div>

        {/* Inner spinning segment */}
        <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-blue-600 rounded-full animate-spin"></div>
      </div>

      <p className="mt-4 text-gray-600 font-medium">
        Finding the best experts for you...
      </p>
    </div>
  );
}
