import type { ChangeEvent, CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { FallingAmbient } from './components/FallingAmbient';
import { EnvelopeHero } from './components/EnvelopeHero';
import { PolaroidDrawing, type DrawingKind } from './components/PolaroidDrawings';
import { CelebrationOverlay } from './components/CelebrationOverlay';

const LETTER_TEXT =
  'Oyeee, you are the best part of my year. Your smile fills my days with joy, and your love makes my world beautiful. As a new year begins, I look forward to every day, every year and a lifetime of happiness with you. I love you. Apka Nawaz';

interface PolaroidItem {
  id: string;
  caption: string;
  drawing: DrawingKind;
  defaultPhoto: string;
  tilt: string;
  objectPosition: string;
}

const POLAROIDS: PolaroidItem[] = [
  {
    id: 'smile',
    caption: 'My favourite smile',
    drawing: 'rose',
    defaultPhoto: '/assets/aistudio/IMG_9769_1c9ab6b2.jpg',
    tilt: '-3.2deg',
    objectPosition: 'center 25%',
  },
  {
    id: 'happy',
    caption: 'My happy place',
    drawing: 'couple-moon',
    defaultPhoto: '/assets/aistudio/952a9e94-d046-41a4-9cbc-f152b005be2d_3d0096d4.JPG',
    tilt: '2.4deg',
    objectPosition: 'center 18%',
  },
  {
    id: 'tomorrow',
    caption: 'My today and tomorrow',
    drawing: 'heart-balloons',
    defaultPhoto: '/assets/aistudio/e1802766-1492-4dde-b9e6-e59c4aee22f6_cf0c89a5.JPG',
    tilt: '-2.1deg',
    objectPosition: 'center 22%',
  },
];

interface LoveNote {
  id: number;
  prompt: string;
  reveal: string;
}

const LOVE_NOTES: LoveNote[] = [
  {
    id: 0,
    prompt: '💗 Tap for reason one',
    reveal: 'Your smile lights up my whole day.',
  },
  {
    id: 1,
    prompt: '💜 Tap for reason two',
    reveal: 'I can be completely myself with you.',
  },
  {
    id: 2,
    prompt: '🌸 Tap for reason three',
    reveal: 'You make ordinary moments feel special.',
  },
];

const TOTAL_PAGES = 7;

export default function App() {
  // 0 = Opening envelope screen, 1..7 = Story pages
  const [page, setPage] = useState(0);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  // Polaroid photos state (pre-filled with user attachments; customizable via Add photo)
  const [photos, setPhotos] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {
      smile: POLAROIDS[0].defaultPhoto,
      happy: POLAROIDS[1].defaultPhoto,
      tomorrow: POLAROIDS[2].defaultPhoto,
    };
    try {
      const saved = window.localStorage.getItem('nisha_2027_polaroids');
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        return { ...initial, ...parsed };
      }
    } catch {
      // Ignore storage errors
    }
    return initial;
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Typewriter letter state (page 4)
  const [typedCount, setTypedCount] = useState(0);

  // Tap-to-open notes state (page 5)
  const [openNotes, setOpenNotes] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (page !== 4) {
      setTypedCount(0);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedCount(LETTER_TEXT.length);
      return;
    }

    setTypedCount(0);
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedCount(idx);
      if (idx >= LETTER_TEXT.length) {
        window.clearInterval(timer);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [page]);

  const handleOpenEnvelope = () => {
    if (envelopeOpening) return;
    setEnvelopeOpening(true);
    window.setTimeout(() => {
      setPage(1);
      setEnvelopeOpening(false);
    }, 520);
  };

  const handlePhotoUpload = (id: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextUrl = reader.result;
        setFailedImages((prev) => ({ ...prev, [id]: false }));
        setPhotos((prev) => {
          const updated = { ...prev, [id]: nextUrl };
          try {
            window.localStorage.setItem('nisha_2027_polaroids', JSON.stringify(updated));
          } catch {
            // Skip persisting oversized images while keeping them live in state
          }
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const toggleNote = (id: number) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const goBack = () => {
    setPage((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setPage((prev) => Math.min(TOTAL_PAGES, prev + 1));
  };

  const handleCelebrate = () => {
    setCelebrating(true);
  };

  const handleCloseCelebration = () => {
    setCelebrating(false);
    setPage(7);
  };

  return (
    <div className="bg-lavender-pink relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Persistent falling petals, hearts, and sparkles */}
      <FallingAmbient count={28} subtle={page === 3 || page === 4} />

      {/* Opening screen */}
      {page === 0 && <EnvelopeHero opening={envelopeOpening} onOpen={handleOpenEnvelope} />}

      {/* Story pages 1–7 */}
      {page > 0 && (
        <main className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-between px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-10">
          {/* Quiet top spacing / page indicator */}
          <div className="flex w-full max-w-4xl items-center justify-center">
            <div
              className="flex items-center gap-2.5"
              role="tablist"
              aria-label="Story pages"
            >
              {Array.from({ length: TOTAL_PAGES }, (_, index) => {
                const stepNum = index + 1;
                const active = page === stepNum;
                const visited = stepNum < page;
                return (
                  <button
                    key={stepNum}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Page ${stepNum}`}
                    onClick={() => setPage(stepNum)}
                    className={`rounded-full transition-all duration-300 ${
                      active
                        ? 'h-2.5 w-7 bg-[#6b215f] shadow-[0_2px_8px_rgba(74,25,66,0.28)]'
                        : visited
                          ? 'h-2.5 w-2.5 bg-[#8f4c84]/70 hover:bg-[#6b215f]'
                          : 'h-2.5 w-2.5 bg-white/65 hover:bg-white'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Active Page Content */}
          <section
            key={page}
            className="animate-page-enter my-auto flex w-full max-w-4xl flex-col items-center justify-center py-6 text-center sm:py-8"
          >
            {/* Page 1 */}
            {page === 1 && (
              <div className="glass-card flex w-full max-w-lg flex-col items-center rounded-[32px] px-7 py-12 sm:px-12 sm:py-16">
                <div className="animate-heart-beat mb-7 text-[4.5rem] leading-none sm:text-[5.5rem]">
                  💖
                </div>
                <h1 className="mb-4 text-[clamp(2.5rem,8vw,3.8rem)] font-bold leading-[1.15] text-[#4a1942] [text-wrap:balance]">
                  Happy New Year, my love
                </h1>
                <p className="text-lg font-medium leading-relaxed text-[#5c2653] sm:text-xl">
                  I made a little story for you.
                </p>
              </div>
            )}

            {/* Page 2 */}
            {page === 2 && (
              <div className="glass-card flex w-full max-w-lg flex-col items-center rounded-[32px] px-7 py-12 sm:px-12 sm:py-16">
                <div className="animate-gentle-float mb-7 text-[4rem] leading-none tracking-wide sm:text-[4.8rem]">
                  🌙✨
                </div>
                <h1 className="mb-4 text-[clamp(2.5rem,8vw,3.8rem)] font-bold leading-[1.15] text-[#4a1942] [text-wrap:balance]">
                  My New Year wish
                </h1>
                <p className="max-w-sm text-lg font-medium leading-relaxed text-[#5c2653] sm:text-xl">
                  Under every sky in 2027, I want to be next to you.
                </p>
              </div>
            )}

            {/* Page 3 — Three tilted polaroid frames */}
            {page === 3 && (
              <div className="grid w-full max-w-4xl grid-cols-1 items-center justify-items-center gap-8 sm:gap-9 md:grid-cols-3 md:gap-6">
                {POLAROIDS.map((item) => {
                  const photoSrc = photos[item.id];
                  const showFallback = !photoSrc || failedImages[item.id];
                  return (
                    <article
                      key={item.id}
                      className="polaroid-card flex w-full max-w-[272px] flex-col rounded-[6px] p-3 pb-4"
                      style={{ '--tilt': item.tilt } as CSSProperties}
                    >
                      {/* Photo slot or placeholder drawing */}
                      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[2px] bg-[#fdf2f8]">
                        {showFallback ? (
                          <PolaroidDrawing kind={item.drawing} />
                        ) : (
                          <img
                            src={photoSrc}
                            alt={item.caption}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="h-full w-full object-cover"
                            style={{ objectPosition: item.objectPosition }}
                          />
                        )}
                      </div>

                      {/* Caption + subtle placeholder drawing stamp */}
                      <div className="mt-3 flex items-center justify-center gap-2 px-1">
                        <PolaroidDrawing kind={item.drawing} compact />
                        <p className="font-heading text-[1.7rem] font-bold leading-tight text-[#4a1942]">
                          {item.caption}
                        </p>
                      </div>

                      {/* Add photo button */}
                      <div className="mt-2.5 flex justify-center">
                        <input
                          ref={(el) => {
                            fileInputRefs.current[item.id] = el;
                          }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhotoUpload(item.id, e)}
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[item.id]?.click()}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#ffd6e8] to-[#dfd0fb] px-4 py-1.5 text-sm font-semibold text-[#4a1942] shadow-[0_4px_12px_-4px_rgba(74,25,66,0.22)] transition-transform duration-200 hover:scale-105 active:scale-95"
                        >
                          <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Add photo</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Page 4 — Typed out letter by letter */}
            {page === 4 && (
              <div
                onClick={() => setTypedCount(LETTER_TEXT.length)}
                className="letter-paper relative w-full max-w-xl cursor-pointer rounded-[28px] px-7 py-10 text-left sm:px-11 sm:py-12"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setTypedCount(LETTER_TEXT.length);
                  }
                }}
                aria-label="Love letter. Tap to show full letter immediately."
              >
                <div className="mb-5 flex items-center justify-center">
                  <span className="text-3xl leading-none" aria-hidden="true">
                    💌
                  </span>
                </div>
                <p className="min-h-[10.5rem] text-[1.12rem] font-medium leading-[1.85] text-[#4a1942] sm:min-h-[10rem] sm:text-[1.24rem]">
                  {LETTER_TEXT.slice(0, typedCount)}
                  {typedCount < LETTER_TEXT.length && (
                    <span
                      aria-hidden="true"
                      className="animate-caret-blink ml-0.5 inline-block h-[1.15em] w-[2px] translate-y-[2px] rounded-full bg-[#b83b72]"
                    />
                  )}
                </p>
              </div>
            )}

            {/* Page 5 — Why I love you (three tap-to-open notes) */}
            {page === 5 && (
              <div className="flex w-full max-w-lg flex-col items-center">
                <h1 className="mb-7 text-[clamp(2.6rem,9vw,4rem)] font-bold leading-tight text-[#4a1942] drop-shadow-[0_2px_12px_rgba(255,255,255,0.65)]">
                  Why I love you
                </h1>

                <div className="flex w-full flex-col gap-4">
                  {LOVE_NOTES.map((note) => {
                    const isOpen = Boolean(openNotes[note.id]);
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => toggleNote(note.id)}
                        aria-expanded={isOpen}
                        className={`glass-card flex min-h-[78px] w-full flex-col items-center justify-center rounded-[24px] px-6 py-5 text-center transition-all duration-300 active:scale-[0.985] ${
                          isOpen
                            ? 'bg-white/92 shadow-[0_18px_38px_-14px_rgba(107,33,95,0.3)]'
                            : 'hover:scale-[1.015] hover:bg-white/88'
                        }`}
                      >
                        {isOpen ? (
                          <span className="animate-note-reveal text-[1.12rem] font-semibold leading-relaxed text-[#4a1942] sm:text-[1.22rem]">
                            {note.reveal}
                          </span>
                        ) : (
                          <span className="text-[1.08rem] font-semibold text-[#5c2653] sm:text-[1.16rem]">
                            {note.prompt}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Page 6 — My promise for 2027 */}
            {page === 6 && (
              <div className="glass-card flex w-full max-w-lg flex-col items-center rounded-[32px] px-7 py-12 sm:px-12 sm:py-16">
                <div className="animate-gentle-float mb-6 text-[4.5rem] leading-none sm:text-[5.25rem]">
                  🌹
                </div>
                <h1 className="mb-5 text-[clamp(2.5rem,8vw,3.8rem)] font-bold leading-[1.15] text-[#4a1942] [text-wrap:balance]">
                  My promise for 2027
                </h1>
                <p className="max-w-md text-lg font-medium leading-relaxed text-[#5c2653] sm:text-xl">
                  To listen to you, to stand by you, to make you laugh and to choose you every single day.
                </p>
              </div>
            )}

            {/* Page 7 — The proposal */}
            {page === 7 && (
              <div className="glass-card flex w-full max-w-xl flex-col items-center rounded-[32px] px-7 py-12 sm:px-12 sm:py-16">
                <div className="animate-gentle-float mb-6 text-[4.75rem] leading-none sm:text-[5.5rem]">
                  💍
                </div>
                <h1 className="mb-9 text-[clamp(2.55rem,8.5vw,4rem)] font-bold leading-[1.18] text-[#4a1942] [text-wrap:balance]">
                  Nisha, will you be mine forever?
                </h1>
                <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
                  <button
                    type="button"
                    onClick={handleCelebrate}
                    className="inline-flex min-h-[54px] w-full max-w-[210px] items-center justify-center rounded-full bg-gradient-to-r from-[#ff6ea9] to-[#e05297] px-8 py-3 text-lg font-bold text-white shadow-[0_14px_28px_-10px_rgba(190,46,112,0.58)] transition-transform duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                  >
                    Yes ❤️
                  </button>
                  <button
                    type="button"
                    onClick={handleCelebrate}
                    className="inline-flex min-h-[54px] w-full max-w-[210px] items-center justify-center rounded-full bg-gradient-to-r from-[#9b72f2] to-[#c065df] px-8 py-3 text-lg font-bold text-white shadow-[0_14px_28px_-10px_rgba(118,62,199,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                  >
                    Forever 💕
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Bottom thumb-zone navigation */}
          <nav
            className="flex w-full max-w-md items-center justify-center gap-4"
            aria-label="Page navigation"
          >
            <button
              type="button"
              onClick={goBack}
              className="inline-flex min-h-[48px] min-w-[120px] items-center justify-center rounded-full border border-white/75 bg-white/62 px-6 py-2.5 text-base font-semibold text-[#4a1942] shadow-[0_8px_20px_-10px_rgba(74,25,66,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-white/85 active:scale-95 whitespace-nowrap"
            >
              Back
            </button>

            {page < TOTAL_PAGES && (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[48px] min-w-[144px] items-center justify-center rounded-full bg-gradient-to-r from-[#e85d9e] to-[#a270eb] px-7 py-2.5 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(115,44,128,0.48)] transition-all duration-200 hover:scale-[1.03] hover:brightness-105 active:scale-95 whitespace-nowrap"
              >
                Next 💕
              </button>
            )}
          </nav>
        </main>
      )}

      {/* Full-screen fireworks celebration */}
      {celebrating && <CelebrationOverlay onBack={handleCloseCelebration} />}
    </div>
  );
}
