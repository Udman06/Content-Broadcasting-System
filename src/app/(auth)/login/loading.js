export default function LoginLoading() {
  return (
    <div className="min-h-screen flex font-sans">
      {/* Left panel skeleton */}
      <div className="hidden md:flex md:w-[48%] bg-[#0F6E56] animate-pulse" />

      {/* Right panel skeleton */}
      <div className="flex-1 flex flex-col justify-center px-10 bg-white">
        <div className="max-w-sm w-full mx-auto space-y-5">
          {/* Badge */}
          <div className="h-7 w-48 rounded-full bg-gray-100 animate-pulse" />
          {/* Heading */}
          <div className="h-8 w-32 rounded-lg bg-gray-100 animate-pulse" />
          {/* Subtitle */}
          <div className="h-4 w-56 rounded bg-gray-100 animate-pulse" />

          {/* Email field */}
          <div className="space-y-2">
            <div className="h-3 w-10 rounded bg-gray-100 animate-pulse" />
            <div className="h-11 w-full rounded-lg bg-gray-100 animate-pulse" />
          </div>

          {/* Password field */}
          <div className="space-y-2">
            <div className="h-3 w-16 rounded bg-gray-100 animate-pulse" />
            <div className="h-11 w-full rounded-lg bg-gray-100 animate-pulse" />
          </div>

          {/* Remember me + forgot */}
          <div className="flex justify-between">
            <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
            <div className="h-3 w-28 rounded bg-gray-100 animate-pulse" />
          </div>

          {/* Button */}
          <div className="h-11 w-full rounded-lg bg-[#0F6E56]/20 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
