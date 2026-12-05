export default function HeroArt() {
  return (
    <svg className="absolute -right-[4vw] top-1/2 -translate-y-1/2 w-[min(58vw,760px)] opacity-95 pointer-events-none max-md:opacity-25 max-md:w-[110vw] max-md:-right-[20vw]" viewBox="0 0 700 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d4ff3a" /><stop offset="1" stopColor="#7cc4ff" /></linearGradient>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#f2ecdf" opacity=".35" /></pattern>
      </defs>
      <g className="animate-floaty">
        <rect x="90" y="70" width="440" height="300" rx="22" fill="#1b1a16" stroke="#f2ecdf" strokeOpacity=".35" strokeWidth="2" />
        <path d="M90 110h440" stroke="#f2ecdf" strokeOpacity=".3" strokeWidth="2" />
        <circle cx="118" cy="90" r="6" fill="#ff5a36" /><circle cx="140" cy="90" r="6" fill="#d4ff3a" /><circle cx="162" cy="90" r="6" fill="#7cc4ff" />
        <rect x="120" y="140" width="210" height="26" rx="6" fill="url(#g1)" /><rect x="120" y="178" width="150" height="26" rx="6" fill="#f2ecdf" opacity=".85" />
        <rect x="120" y="222" width="260" height="10" rx="5" fill="#f2ecdf" opacity=".3" /><rect x="120" y="242" width="200" height="10" rx="5" fill="#f2ecdf" opacity=".3" />
        <rect x="120" y="282" width="110" height="38" rx="19" fill="#d4ff3a" />
        <circle cx="450" cy="230" r="62" fill="#ff5a36" /><circle cx="450" cy="230" r="62" fill="url(#dots)" />
        <path d="M410 290c20-30 70-30 90 0" stroke="#0e0d0b" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="animate-floaty" style={{ animationDelay: "-3s" }}>
        <rect x="300" y="300" width="330" height="210" rx="18" fill="#7cc4ff" transform="rotate(7 465 405)" />
        <g transform="rotate(7 465 405)">
          <rect x="318" y="318" width="294" height="174" rx="8" fill="#0e0d0b" />
          <path d="M318 345h294M318 465h294" stroke="#7cc4ff" strokeWidth="2" strokeDasharray="12 10" />
          <path d="M440 380l50 22-50 22z" fill="#d4ff3a" />
          <rect x="330" y="478" width="270" height="4" rx="2" fill="#f2ecdf" opacity=".25" /><rect x="330" y="478" width="120" height="4" rx="2" fill="#ff5a36" />
        </g>
      </g>
      <g transform="rotate(-18 120 460)"><path d="M70 520L150 390l30 18L100 540z" fill="#f2ecdf" /><path d="M150 390l22-36 32 20-20 38z" fill="#d4ff3a" /><path d="M70 520l-6 30 36-10z" fill="#ff5a36" /></g>
      <path d="M560 60l10 26 26 10-26 10-10 26-10-26-26-10 26-10z" fill="#d4ff3a" />
    </svg>
  );
}
