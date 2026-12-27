interface EnvelopeHeroProps {
  opening: boolean;
  onOpen: () => void;
}

export function EnvelopeHero({ opening, onOpen }: EnvelopeHeroProps) {
  return (
    <main className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-12 text-center">
      <h1 className="animate-page-enter mb-8 text-[clamp(3.6rem,12vw,5.6rem)] font-bold leading-none text-[#4a1942] drop-shadow-[0_4px_18px_rgba(255,255,255,0.65)]">
        Oyeee
      </h1>

      <button
        type="button"
        onClick={onOpen}
        disabled={opening}
        aria-label="Tap the envelope to open"
        className="group relative flex flex-col items-center focus-visible:outline-none"
      >
        <div
          className={`relative transition-transform duration-500 ease-out ${
            opening ? 'scale-110 -translate-y-4 opacity-0' : 'animate-envelope-bob group-hover:scale-105 group-active:scale-95'
          }`}
        >
          {/* Layered tactile pink-to-lavender envelope */}
          <div className="relative h-[168px] w-[258px] sm:h-[192px] sm:w-[296px]">
            {/* Back envelope body */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[22px] shadow-[0_24px_48px_-14px_rgba(74,25,66,0.34),0_4px_14px_rgba(255,255,255,0.55)_inset]"
              style={{
                background: 'linear-gradient(135deg, #ffd6e8 0%, #eabfe9 52%, #c9aef5 100%)',
                border: '1.5px solid rgba(255,255,255,0.75)',
              }}
            >
              {/* Inner letter peeking up on tap */}
              <div
                className={`absolute left-1/2 top-4 h-[78%] w-[82%] -translate-x-1/2 rounded-xl bg-white/95 shadow-sm transition-transform duration-500 ease-out ${
                  opening ? '-translate-y-12' : 'translate-y-2'
                }`}
              >
                <div className="mt-4 flex flex-col items-center gap-2 px-5">
                  <div className="h-1.5 w-16 rounded-full bg-[#ffd6e8]" />
                  <div className="h-1.5 w-24 rounded-full bg-[#e5d5fa]" />
                  <div className="h-1.5 w-20 rounded-full bg-[#ffd6e8]/80" />
                </div>
              </div>

              {/* Left & right side pocket folds */}
              <svg
                viewBox="0 0 300 200"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffcae2" />
                    <stop offset="100%" stopColor="#d9bbf5" />
                  </linearGradient>
                  <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#c9aef5" />
                    <stop offset="100%" stopColor="#f5c6e5" />
                  </linearGradient>
                  <linearGradient id="envBottom" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffbfd9" />
                    <stop offset="50%" stopColor="#efd0f7" />
                    <stop offset="100%" stopColor="#bfa0f3" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 155,108 0,200" fill="url(#envLeft)" opacity="0.92" />
                <polygon points="300,0 145,108 300,200" fill="url(#envRight)" opacity="0.92" />
                <polygon points="0,200 150,96 300,200" fill="url(#envBottom)" />
                <polyline
                  points="0,200 150,96 300,200"
                  fill="none"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Top triangular flap that swings open */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-out"
              style={{
                transform: opening ? 'perspective(700px) rotateX(170deg)' : 'perspective(700px) rotateX(0deg)',
              }}
            >
              <svg
                viewBox="0 0 300 116"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_6px_10px_rgba(88,28,100,0.16)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="envFlap" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffb8d7" />
                    <stop offset="55%" stopColor="#e5bff4" />
                    <stop offset="100%" stopColor="#b997f2" />
                  </linearGradient>
                </defs>
                <path
                  d="M2,12 Q2,2 14,2 L286,2 Q298,2 298,12 L156,109 Q150,113 144,109 Z"
                  fill="url(#envFlap)"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Center 💌 seal */}
            <span
              className={`absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 text-[3.35rem] leading-none drop-shadow-[0_6px_14px_rgba(74,25,66,0.22)] transition-transform duration-300 sm:text-[3.75rem] ${
                opening ? 'scale-125 opacity-0' : 'group-hover:scale-110'
              }`}
            >
              💌
            </span>
          </div>
        </div>

        {/* Soft floating ground shadow */}
        <div
          aria-hidden="true"
          className={`mt-5 h-4 w-[180px] rounded-full bg-[#4a1942] blur-xl sm:w-[210px] ${
            opening ? 'opacity-0' : 'animate-shadow-pulse'
          }`}
        />

        <span className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white/55 px-6 py-2 text-lg font-semibold tracking-wide text-[#4a1942] shadow-[0_8px_20px_-10px_rgba(74,25,66,0.25)] backdrop-blur-sm transition-colors duration-200 group-hover:bg-white/75 sm:text-xl">
          Tap the envelope
        </span>
      </button>
    </main>
  );
}
