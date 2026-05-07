import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex font-sans">
      {/* LEFT — decorative panel (hidden on mobile, visible md+) */}
      <div className="hidden md:flex md:w-[48%] relative flex-col justify-end p-10 bg-[#0F6E56] overflow-hidden shrink-0">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute w-[320px] h-[320px] -top-20 -right-20 rounded-full border border-white/15" />
        <div className="absolute w-[200px] h-[200px] bottom-10 -left-14 rounded-full border border-white/15" />

        <p className="relative z-10 text-[9px] tracking-widest uppercase text-white/50 mb-2">
          Content Broadcasting System
        </p>
        <h2 className="relative z-10 font-serif text-3xl leading-snug text-white">
          Broadcast <em className="text-[#9FE1CB]">smarter</em>,<br />
          reach further
        </h2>
        <p className="relative z-10 text-xs text-white/60 mt-3 leading-relaxed max-w-[220px]">
          Manage, approve, and distribute educational content across every
          channel.
        </p>
      </div>

      <div
        className="
        relative flex-1 flex flex-col justify-center
        px-6 sm:px-10
        bg-[#0F6E56] md:bg-white
        overflow-hidden
      "
      >
        <div
          className="absolute inset-0 opacity-[0.06] md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Mobile-only: decorative circles */}
        <div className="md:hidden absolute w-[320px] h-[320px] -top-20 -right-20 rounded-full border border-white/15" />
        <div className="md:hidden absolute w-[200px] h-[200px] bottom-10 -left-14 rounded-full border border-white/15" />

        {/* Form card */}
        <div
          className="
          relative z-10 w-full mx-auto
          max-w-sm
          md:bg-transparent
          bg-white/10 md:bg-none
          backdrop-blur-sm md:backdrop-blur-none
          rounded-2xl md:rounded-none
          p-6 sm:p-8 md:p-0
        "
        >
          {/* Brand badge */}
          <div className="inline-flex items-center gap-2 bg-[#E1F5EE] rounded-full px-3 py-1 mb-7">
            <div className="w-5 h-5 rounded-full bg-[#0F6E56] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                <polygon points="3,2 8,5 3,8" />
              </svg>
            </div>
            <span className="text-[13px] font-medium text-[#085041] tracking-wide">
              Content Broadcasting System
            </span>
          </div>

          {/* Heading — white on mobile, dark on desktop */}
          <h1 className="text-2xl font-serif text-white md:text-gray-900 mb-1">
            Welcome
          </h1>
          <p className="text-sm text-white/70 md:text-gray-400 mb-7">
            Sign in to your account to continue
          </p>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
