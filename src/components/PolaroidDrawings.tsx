export type DrawingKind = 'rose' | 'couple-moon' | 'heart-balloons';

interface PolaroidDrawingProps {
  kind: DrawingKind;
  compact?: boolean;
}

export function PolaroidDrawing({ kind, compact = false }: PolaroidDrawingProps) {
  if (kind === 'rose') {
    return (
      <svg
        viewBox="0 0 180 180"
        className={compact ? 'h-9 w-9 shrink-0' : 'h-full w-full'}
        aria-label="Pink rose drawing"
        role="img"
      >
        {!compact && (
          <rect width="180" height="180" fill="url(#roseBg)" />
        )}
        <defs>
          <linearGradient id="roseBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff0f6" />
            <stop offset="100%" stopColor="#f3e8ff" />
          </linearGradient>
        </defs>
        {/* Stem */}
        <path
          d="M90 100 C88 122, 92 140, 88 162"
          fill="none"
          stroke="#4f8f69"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path
          d="M89 130 C70 120, 56 124, 52 138 C66 144, 80 140, 89 130 Z"
          fill="#74b48a"
          stroke="#4f8f69"
          strokeWidth="2.5"
        />
        <path
          d="M91 122 C110 112, 124 114, 130 128 C115 135, 100 132, 91 122 Z"
          fill="#8bc59d"
          stroke="#4f8f69"
          strokeWidth="2.5"
        />
        {/* Rose outer petals */}
        <path
          d="M90 36 C60 36, 46 64, 56 88 C66 110, 114 110, 124 88 C134 64, 120 36, 90 36 Z"
          fill="#ff8fbf"
          stroke="#b83b72"
          strokeWidth="2.5"
        />
        <path
          d="M66 56 C52 68, 56 96, 84 102 C112 102, 126 78, 114 56"
          fill="#ffa8cd"
          stroke="#b83b72"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Inner spiral */}
        <path
          d="M90 48 C72 48, 66 66, 76 78 C86 88, 106 84, 108 68 C108 56, 94 52, 86 60 C80 66, 84 74, 92 72"
          fill="#ff6ea9"
          stroke="#9e2a5f"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Soft highlight sparkles */}
        <circle cx="52" cy="44" r="3" fill="#c9aef5" />
        <circle cx="132" cy="48" r="2.5" fill="#ffb8d7" />
        <circle cx="122" cy="34" r="2" fill="#c9aef5" />
      </svg>
    );
  }

  if (kind === 'couple-moon') {
    const skyId = compact ? 'moonSkyCompact' : 'moonSkyFull';
    return (
      <svg
        viewBox="0 0 180 180"
        className={compact ? 'h-9 w-9 shrink-0' : 'h-full w-full'}
        aria-label="Couple under the moon drawing"
        role="img"
      >
        <defs>
          <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6c4d9e" />
            <stop offset="65%" stopColor="#c49ce8" />
            <stop offset="100%" stopColor="#ffd6e8" />
          </linearGradient>
        </defs>
        <rect
          width="180"
          height="180"
          rx={compact ? '36' : '0'}
          fill={`url(#${skyId})`}
        />
        {/* Stars */}
        <circle cx="32" cy="34" r="2.4" fill="#fff9db" />
        <circle cx="58" cy="24" r="1.8" fill="#ffffff" />
        <circle cx="134" cy="30" r="2.2" fill="#fff9db" />
        <circle cx="152" cy="56" r="1.7" fill="#ffffff" />
        <circle cx="28" cy="72" r="1.6" fill="#fff0f6" />
        {/* Crescent moon */}
        <path
          d="M112 28 A26 26 0 1 0 144 68 A20 20 0 1 1 112 28 Z"
          fill="#fff5d1"
        />
        {/* Hill */}
        <path
          d="M0 142 Q90 112 180 142 L180 180 L0 180 Z"
          fill="#4a1942"
        />
        {/* Couple silhouettes sitting close together */}
        {/* Boy */}
        <circle cx="77" cy="108" r="10.5" fill="#321132" />
        <path
          d="M62 150 C62 128, 69 120, 78 120 C87 120, 92 128, 92 150 Z"
          fill="#321132"
        />
        {/* Girl leaning gently on his shoulder */}
        <circle cx="99" cy="112" r="9.5" fill="#321132" />
        <path
          d="M90 115 C84 128, 86 142, 92 150 L114 150 C115 130, 108 121, 99 121 Z"
          fill="#321132"
        />
        {/* Little floating heart above them */}
        <path
          d="M89 91 C89 87, 83 86, 83 91 C83 95, 89 99, 89 99 C89 99, 95 95, 95 91 C95 86, 89 87, 89 91 Z"
          fill="#ff85ba"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 180"
      className={compact ? 'h-9 w-9 shrink-0' : 'h-full w-full'}
      aria-label="Two heart balloons drawing"
      role="img"
    >
      {!compact && (
        <rect width="180" height="180" fill="url(#balloonBg)" />
      )}
      <defs>
        <linearGradient id="balloonBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3e8ff" />
          <stop offset="100%" stopColor="#ffe0ee" />
        </linearGradient>
      </defs>
      {/* Strings */}
      <path
        d="M66 96 C62 118, 78 134, 88 156"
        fill="none"
        stroke="#8d5a97"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M114 88 C118 112, 102 132, 92 156"
        fill="none"
        stroke="#8d5a97"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Left pink heart balloon */}
      <path
        d="M66 56 C66 42, 42 40, 42 60 C42 78, 66 94, 66 94 C66 94, 90 78, 90 60 C90 40, 66 42, 66 56 Z"
        fill="#ff80b5"
        stroke="#c03875"
        strokeWidth="2.4"
      />
      <path
        d="M52 55 C52 50, 58 49, 60 52"
        fill="none"
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Right lavender heart balloon */}
      <path
        d="M114 48 C114 34, 90 32, 90 52 C90 70, 114 86, 114 86 C114 86, 138 70, 138 52 C138 32, 114 34, 114 48 Z"
        fill="#b892f7"
        stroke="#6d3fb5"
        strokeWidth="2.4"
      />
      <path
        d="M100 47 C100 42, 106 41, 108 44"
        fill="none"
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Little bow where strings meet */}
      <path
        d="M84 156 C78 150, 74 158, 84 158 C94 158, 90 150, 96 156"
        fill="none"
        stroke="#c03875"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Sparkles */}
      <circle cx="34" cy="40" r="2.8" fill="#c9aef5" />
      <circle cx="146" cy="36" r="2.5" fill="#ff8fbf" />
      <circle cx="142" cy="96" r="2.2" fill="#b892f7" />
    </svg>
  );
}
