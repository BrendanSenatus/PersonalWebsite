import { useState } from "react";

// Slide carousel. Arrow keys work while any of its controls has focus (key events bubble to the section),
// so the rest of the page keeps normal keyboard behavior and the viewer adds no extra tab stop.
export default function SlideViewer({ slides, label }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);
  const slide = slides[index];

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const navButton =
    "flex h-11 w-11 items-center justify-center border border-ink text-lg hover:bg-ink hover:text-paper";

  return (
    <section aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div className="border border-ink">
        <div className="bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slide.src} alt={slide.alt} width={720} height={405} className="block h-auto w-full" />
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-rule px-5 py-4">
          <div aria-live="polite" className="min-w-0">
            <p className="font-mono text-[13px] text-muted">
              Slide {index + 1} of {count}
            </p>
            <p className="mt-1 text-[15px]">{slide.caption}</p>
            {slide.lookingBack && (
              <p className="mt-2 text-[15px] text-ink-2">
                <span className="font-mono text-[13px] text-signal">Looking back: </span>
                {slide.lookingBack}
              </p>
            )}
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={prev} aria-label="Previous slide" className={navButton}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={next} aria-label="Next slide" className={navButton}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className={`border ${i === index ? "border-signal ring-1 ring-signal" : "border-rule hover:border-ink"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" width={720} height={405} className="block h-auto w-full bg-white" />
          </button>
        ))}
      </div>
    </section>
  );
}
