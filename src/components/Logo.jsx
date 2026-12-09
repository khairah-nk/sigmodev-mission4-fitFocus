function Logo({ size = 40 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-bg)" />

      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12v9a3.5 3.5 0 0 0 2.5 3.4V52a1.5 1.5 0 0 0 3 0V24.4A3.5 3.5 0 0 0 17 21v-9" />
        <path d="M13 12v8" />
        <path d="M52.5 52V12c-3.6 2.4-5 7-5 12.5 0 3 1.2 4.6 3.3 5.2" />
      </g>

      <g className="logo-plate">
        <circle cx="32" cy="32" r="14.5" fill="#0f172a" stroke="#fff" strokeWidth="2.4" />
        <circle cx="32" cy="32" r="9.5" fill="none" stroke="#334155" strokeWidth="2" />
        <circle cx="32" cy="32" r="4.6" fill="#f59e0b" />
        <circle cx="32" cy="32" r="2" fill="#0f172a" />
        <circle cx="32" cy="21.5" r="1.3" fill="#475569" />
      </g>
    </svg>
  );
}

export default Logo;
