/**
 * Fine couture champagne-gold botanical crest & diamond flourish SVGs.
 * All paths use class "crest-draw" so GSAP can animate stroke-dashoffset cleanly.
 */
export function BotanicalSprig({ className = '', flipped = false }) {
  return (
    <svg
      className={`botanical-sprig ${flipped ? 'botanical-sprig--flipped' : ''} ${className}`}
      viewBox="0 0 220 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left graceful stem & leaves */}
      <path
        className="crest-draw"
        d="M18 22 C48 22, 72 20, 102 20"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        className="crest-draw"
        d="M52 21 C48 13, 39 10, 34 14 C39 18, 46 20, 52 21 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />
      <path
        className="crest-draw"
        d="M68 20 C65 28, 56 32, 50 28 C56 23, 63 21, 68 20 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />
      <path
        className="crest-draw"
        d="M84 20 C82 12, 74 9, 69 13 C74 17, 80 19, 84 20 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />

      {/* Right graceful stem & leaves (mirrored) */}
      <path
        className="crest-draw"
        d="M202 22 C172 22, 148 20, 118 20"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        className="crest-draw"
        d="M168 21 C172 13, 181 10, 186 14 C181 18, 174 20, 168 21 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />
      <path
        className="crest-draw"
        d="M152 20 C155 28, 164 32, 170 28 C164 23, 157 21, 152 20 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />
      <path
        className="crest-draw"
        d="M136 20 C138 12, 146 9, 151 13 C146 17, 140 19, 136 20 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="rgba(199, 178, 142, 0.14)"
      />

      {/* Center blooming rose-diamond emblem */}
      <path
        className="crest-draw"
        d="M110 11 L116 20 L110 29 L104 20 Z"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="rgba(199, 178, 142, 0.22)"
      />
      <circle className="crest-dot" cx="110" cy="20" r="1.8" fill="currentColor" />
      <circle className="crest-dot" cx="95" cy="14" r="1.05" fill="currentColor" opacity="0.65" />
      <circle className="crest-dot" cx="125" cy="14" r="1.05" fill="currentColor" opacity="0.65" />
      <circle className="crest-dot" cx="12" cy="22" r="1.15" fill="currentColor" opacity="0.55" />
      <circle className="crest-dot" cx="208" cy="22" r="1.15" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/**
 * Delicate arched double-hairline luxury invitation crest frame.
 */
export function ArchCrestFrame({ className = '' }) {
  return (
    <svg
      className={`arch-crest-frame ${className}`}
      viewBox="0 0 320 440"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer delicate arch */}
      <path
        className="crest-draw"
        pathLength="100"
        d="M16 420 L16 164 C16 74 80 18 160 18 C240 18 304 74 304 164 L304 420 C304 424 300 426 296 426 L24 426 C20 426 16 424 16 420 Z"
        stroke="currentColor"
        strokeWidth="1.05"
        opacity="0.72"
      />
      {/* Inner recessed hairline arch */}
      <path
        className="crest-draw"
        pathLength="100"
        d="M25 412 L25 166 C25 83 85 28 160 28 C235 28 295 83 295 166 L295 412 C295 415 292 417 289 417 L31 417 C28 417 25 415 25 412 Z"
        stroke="currentColor"
        strokeWidth="0.65"
        opacity="0.46"
      />
      {/* Top crown diamond */}
      <path
        className="crest-draw"
        pathLength="100"
        d="M160 11 L165 18 L160 25 L155 18 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="rgba(255, 253, 249, 0.92)"
      />
      {/* Bottom subtle diamond */}
      <path
        className="crest-draw"
        pathLength="100"
        d="M160 416 L164 421.5 L160 427 L156 421.5 Z"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="rgba(255, 253, 249, 0.92)"
      />
    </svg>
  );
}
