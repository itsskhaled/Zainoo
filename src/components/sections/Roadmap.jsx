import Image from "next/image";
import ScrollProgress from "@/components/ui/ScrollProgress";
import RevealGroup from "@/components/ui/RevealGroup";
import Star from "@/components/ui/Star";
import { roadmap } from "@/lib/content";

const CARD_COUNT = roadmap.steps.length + 1; // + بطاقة الختام
// طول المسار العمودي يحدّد مدى السحب الأفقي
const TRACK_SVH = 100 + CARD_COUNT * 62;

// عتبة الرصد أفقياً: البطاقة شبه ملء الشاشة فتكفي نسبة معتدلة
const CARD_THRESHOLD = 0.55;

export default function Roadmap() {
  return (
    <ScrollProgress
      id="roadmap"
      className="h-pin-section relative bg-navy"
      style={{ height: `${TRACK_SVH}svh` }}
    >
      <div className="h-pin-sticky sticky top-0 h-[100svh] overflow-hidden">
        {/* الترويسة العائمة */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 pt-10 sm:px-10">
          <p className="font-mono text-[0.7rem] tracking-[0.3em] text-blush/70">
            <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
            {roadmap.eyebrow}
          </p>
          <span className="font-mono text-xs tracking-widest text-canvas/40">
            {roadmap.hint} ↓
          </span>
        </div>

        {/* المسار الأفقي — dir=ltr ليتقدّم يساراً بثبات */}
        <div className="flex h-full items-center overflow-hidden" dir="ltr">
          <div className="h-track flex w-max items-stretch gap-5 px-[4vw] sm:gap-8">
            {/* الخطوات — القصة بالترتيب */}
            {roadmap.steps.map((step) => (
              <RevealGroup
                as="article"
                key={step.n}
                once={false}
                threshold={CARD_THRESHOLD}
                className="h-card glass-frame-dark flex h-[80svh] w-[92vw] max-w-[560px] shrink-0 flex-col justify-between rounded-[2rem] p-8 sm:p-12"
              >
                <div className="flex items-start justify-between">
                  <span dir="ltr" className="font-display text-7xl text-blush/40 sm:text-8xl">
                    {step.n}
                  </span>
                  <span className="mt-3 rounded-full border border-blush/25 px-4 py-1.5 font-ar text-sm font-medium text-gold">
                    {step.key}
                  </span>
                </div>

                <div dir="rtl">
                  <h3 className="font-ar text-3xl font-semibold text-canvas sm:text-5xl">
                    {step.title}
                  </h3>
                  <p className="mt-5 max-w-[38ch] font-body text-lg leading-[1.95] text-canvas/70 sm:text-xl">
                    {step.body}
                  </p>
                </div>
              </RevealGroup>
            ))}

            {/* بطاقة الختام أخيراً — الذروة بعد بناء القصة */}
            <RevealGroup
              as="article"
              once={false}
              threshold={CARD_THRESHOLD}
              className="h-card relative h-[80svh] w-[92vw] max-w-[560px] shrink-0 overflow-hidden rounded-[2rem]"
            >
              <Image
                src={roadmap.finale.img}
                alt={roadmap.finale.alt}
                fill
                quality={90}
                sizes="(max-width: 640px) 92vw, 560px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10"
              />
              <div
                dir="rtl"
                className="absolute inset-x-0 bottom-0 p-8 sm:p-12"
              >
                <p className="font-mono text-[0.68rem] tracking-[0.28em] text-gold">
                  {roadmap.eyebrow}
                </p>
                <h2 className="mt-5 font-ar text-4xl leading-[1.2] font-semibold text-canvas sm:text-6xl">
                  {roadmap.finale.line}
                  <span className="block text-gold">{roadmap.finale.emph}</span>
                </h2>
              </div>
            </RevealGroup>
          </div>
        </div>
      </div>
    </ScrollProgress>
  );
}
