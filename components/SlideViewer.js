import { useState } from "react";
import { Arrow } from "./ui";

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
    "flex h-12 w-12 flex-none items-center justify-center border-[1.5px] border-ink bg-white text-ink transition-colors hover:bg-ink hover:text-white";

  return (
    <section aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div className="border border-rule bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={slide.src} alt={slide.alt} width={720} height={405} className="block h-auto w-full" />
      </div>
      <div className="mt-3 flex items-start gap-3">
        <button type="button" onClick={prev} aria-label="Previous slide" className={navButton}>
          <Arrow direction="left" className="h-4 w-4" />
        </button>
        <button type="button" onClick={next} aria-label="Next slide" className={navButton}>
          <Arrow direction="right" className="h-4 w-4" />
        </button>
        <div aria-live="polite" className="min-w-0 pt-0.5 text-[15px] leading-[22px] text-ink-2">
          <p>
            <b className="font-bold text-ink">
              {index + 1} of {count}.
            </b>{" "}
            {slide.caption}
          </p>
          {slide.lookingBack && (
            <p className="mt-2">
              <span className="font-semibold text-brass-text">Looking back: </span>
              {slide.lookingBack}
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className={`h-[41px] w-[72px] flex-none bg-white p-0 sm:h-[45px] sm:w-20 ${
              i === index ? "border-2 border-ink" : "border border-rule hover:border-ink"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" width={720} height={405} className="block h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}
