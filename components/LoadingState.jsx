// Skeleton shown while posts are being generated
export default function LoadingState() {
  return (
    <div className="space-y-4">
      {/* Fake tab bar */}
      <div className="flex border-b border-gray-800">
        {['LinkedIn', 'Twitter / X', 'Reddit'].map((label) => (
          <div key={label} className="px-6 py-3">
            <div className="h-4 w-20 bg-gray-800 rounded animate-pulse" />
          </div>
        ))}
      </div>

      {/* Fake cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3"
          >
            <div className="flex justify-between">
              <div className="h-3 w-20 bg-gray-800 rounded animate-pulse" />
              <div className="h-7 w-36 bg-gray-800 rounded animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-gray-800 rounded animate-pulse" />
              <div className="h-3 w-full bg-gray-800 rounded animate-pulse" />
              <div className="h-3 w-5/6 bg-gray-800 rounded animate-pulse" />
              <div className="h-3 w-4/5 bg-gray-800 rounded animate-pulse" />
              <div className="h-3 w-3/4 bg-gray-800 rounded animate-pulse" />
            </div>
            <div className="flex gap-2 pt-1">
              <div className="h-5 w-16 bg-gray-800 rounded-full animate-pulse" />
              <div className="h-5 w-20 bg-gray-800 rounded-full animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 animate-pulse">
        Generating your posts with Claude...
      </p>
    </div>
  )
}
