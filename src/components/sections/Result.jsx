import Reveal from "@/components/ui/Reveal";
import Star from "@/components/ui/Star";
import ScoreCounter from "@/components/ui/ScoreCounter";
import { result } from "@/lib/content";
import { RESULT_ANNOUNCED, RESULT_SCORE } from "@/lib/config";

export default function Result() {
  const score = RESULT_SCORE.trim();
  const hasScore = RESULT_ANNOUNCED && score !== "" && Number.isFinite(+score);

  return (
    <section
      id="result"
      className="relative overflow-hidden bg-blush-soft px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[auto_3px_1fr] lg:gap-16">
        {/* الرقم */}
        <div className="flex flex-col items-center lg:items-start">
          <Reveal
            as="p"
            className="font-mono text-[0.7rem] tracking-[0.28em] text-plum/70"
          >
            <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
            {result.eyebrow}
          </Reveal>

          <Reveal delay="120ms" className="mt-5">
            <p className="sr-only">
              {result.srLabel}
              {hasScore ? `: ${score}` : ""}
            </p>
            <span
              aria-hidden="true"
              className="block font-display text-[clamp(6rem,21vw,14rem)] leading-[0.78] tracking-[-0.04em] text-plum"
            >
              {hasScore ? (
                <ScoreCounter value={score} />
              ) : (
                <span className="text-plum/25">{result.placeholder}</span>
              )}
            </span>
          </Reveal>

          <Reveal
            as="p"
            delay="220ms"
            className="mt-4 font-ar text-sm tracking-[0.12em] text-ink-3"
          >
            {hasScore ? result.scoreLabel : result.waiting}
          </Reveal>
        </div>

        {/* شريط الوشاح */}
        <Reveal
          aria-hidden="true"
          delay="180ms"
          className="sash-band hidden h-full min-h-[340px] w-[3px] rounded-full lg:block"
        />

        {/* التهنئة */}
        <div className="max-w-[52ch] text-center lg:text-start">
          <Reveal
            as="h2"
            delay="200ms"
            className="font-ar text-4xl leading-[1.25] font-semibold text-balance text-ink sm:text-5xl"
          >
            {result.title}
          </Reveal>

          <Reveal
            as="p"
            delay="300ms"
            className="mt-7 font-body text-lg leading-[2] text-ink-2"
          >
            {result.body}
          </Reveal>

          <Reveal
            delay="400ms"
            className="mt-9 flex items-center justify-center gap-4 lg:justify-start"
          >
            <span aria-hidden="true" className="h-px w-12 shrink-0 bg-gold" />
            <p className="font-ar text-lg font-medium text-plum">
              {result.closing}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
