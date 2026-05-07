export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex bg-[#F4FAF8] font-sans">
      {/* Sidebar skeleton */}
      <div className="w-72 h-screen bg-[#0A4A39] shrink-0 hidden md:flex flex-col p-5 gap-4">
        {/* Logo */}
        <div className="h-8 w-36 rounded-lg bg-white/10 animate-pulse" />
        <div className="h-px bg-white/10 my-2" />
        {/* Nav items */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-10 w-full rounded-lg bg-white/10 animate-pulse"
          />
        ))}
      </div>

      {/* Main skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <div className="h-16 bg-white border-b border-gray-100 px-6 flex items-center justify-between">
          <div className="h-9 w-64 rounded-lg bg-gray-100 animate-pulse" />
          <div className="flex gap-2">
            <div className="h-9 w-9 rounded-lg bg-gray-100 animate-pulse" />
            <div className="h-9 w-28 rounded-lg bg-gray-100 animate-pulse" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-5">
          {/* Header */}
          <div className="h-8 w-48 rounded-lg bg-gray-200 animate-pulse" />

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-xl bg-white border border-gray-100 animate-pulse"
              />
            ))}
          </div>

          {/* Content grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-xl bg-white border border-gray-100 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
