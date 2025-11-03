import { ExpertWithInsight } from '@/types/expert';

interface ExpertCardProps {
  expert: ExpertWithInsight;
}

/**
 * ExpertCard component displays individual expert information
 * including AI-generated insights
 */
export default function ExpertCard({ expert }: ExpertCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-100">
      {/* Header with name and category */}
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-1">
          {expert.name}
        </h3>
        <p className="text-sm font-medium text-blue-600">
          {expert.category}
        </p>
      </div>

      {/* Bio */}
      <p className="text-gray-700 text-sm mb-4 line-clamp-2">
        {expert.bio}
      </p>

      {/* AI Insight */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-md p-3 mb-4 border-l-4 border-purple-500">
        <p className="text-xs font-semibold text-purple-700 mb-1 flex items-center gap-1">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          AI Insight
        </p>
        <p className="text-xs text-gray-700 italic">
          {expert.insight}
        </p>
      </div>

      {/* Rating and Location */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1">
          <svg
            className="w-4 h-4 text-yellow-500 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
          <span className="font-semibold text-gray-900">
            {expert.rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center gap-1 text-gray-600">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="text-xs">
            {expert.location}
          </span>
        </div>
      </div>
    </div>
  );
}
