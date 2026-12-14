interface AmpNxtLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
}

export function AmpNxtLogo({
  variant = "light",
  showSubtitle = true,
  size = "md",
}: AmpNxtLogoProps) {
  const isDark = variant === "dark";
  const iconSize =
    size === "sm" ? "w-8 h-8" : size === "lg" ? "w-12 h-12" : "w-10 h-10";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 drop-shadow-[0_4px_12px_rgba(29,78,216,0.22)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`ampnxt-grad-${variant}-${size}`}
            x1="6"
            y1="4"
            x2="58"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isDark ? "#1E40AF" : "#0F172A"} />
            <stop offset="55%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient
            id={`ampnxt-wave-${variant}-${size}`}
            x1="18"
            y1="40"
            x2="48"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={`url(#ampnxt-grad-${variant}-${size})`}
        />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="15"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r="21"
          stroke="rgba(186,230,253,0.34)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M17 44L27.5 18.5C28.4 16.3 31.6 16.3 32.5 18.5L43 44"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 35H26L28.5 30L31.5 39L34 33L36 35H47"
          stroke={`url(#ampnxt-wave-${variant}-${size})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="11" r="2.2" fill="#38BDF8" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            size === "lg" ? "text-xl" : "text-base sm:text-lg"
          } ${isDark ? "text-white" : "text-slate-900"}`}
        >
          Amp
          <span className={isDark ? "text-sky-400" : "text-blue-700"}>Nxt</span>{" "}
          <span
            className={`font-medium ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Solutions
          </span>
        </span>
        {showSubtitle && (
          <span
            className={`hidden sm:block text-[10px] font-semibold uppercase tracking-[0.16em] mt-1 ${
              isDark ? "text-sky-300/80" : "text-slate-500"
            }`}
          >
            Audio &amp; Home Theatre
          </span>
        )}
      </span>
    </span>
  );
}
