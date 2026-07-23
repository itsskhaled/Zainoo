import Image from "next/image";
import Aurora from "@/components/ui/Aurora";
import StarField from "@/components/ui/StarField";
import Star from "@/components/ui/Star";
import TiltCard from "@/components/ui/TiltCard";
import WordMark from "@/components/ui/WordMark";
import { hero } from "@/lib/content";
import { SITE } from "@/lib/config";

// مواضع رقاقات الكود حول الصورة — كل وحدة بتأخير مختلف حتى ما تطفو بنفس الإيقاع
// على الجوال تقع فوق الكرت (الهوامش ضيّقة)، ومن sm فصاعداً تتوزّع حواليه
const CHIPS = [
  { className: "top-[10%] start-[14%] sm:top-[16%] sm:start-[2%]", delay: "0s" },
  { className: "top-[30%] end-[12%] sm:top-[34%] sm:end-[1%]", delay: "1.4s" },
  { className: "top-[56%] start-[10%] sm:top-[64%] sm:start-[6%]", delay: "2.6s" },
  { className: "top-[74%] end-[16%] sm:top-[78%] sm:end-[8%]", delay: "0.8s" },
  { className: "top-[50%] start-[16%] hidden lg:block", delay: "3.4s" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex h-[100svh] flex-col overflow-hidden"
    >
      <Aurora />
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10" />
      <StarField className="-z-[5]" />

      {/* الاسم الضخم خلف الصورة، يُكشف حرفاً حرفاً بعد رفع الستارة */}
      <h1 className="hero-word pointer-events-none absolute inset-x-0 top-[9%] z-0 text-center">
        <span className="sr-only">{hero.headlineSr}</span>
        <WordMark className="font-display text-[26vw] leading-[0.85] tracking-[-0.03em] text-navy/20" />
      </h1>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6 pt-6 pb-8 sm:px-10">
        <p
          className="hero-in shrink-0 font-mono text-[0.66rem] tracking-[0.32em] text-ink-3 uppercase"
          style={{ "--d": "120ms" }}
        >
          <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
          {SITE.track}
        </p>

        {/* المسرح: الاسم الضخم خلف الصورة، والرقاقات حواليها */}
        <div className="relative flex min-h-0 w-full flex-1 items-end justify-center">
          {CHIPS.map((chip, i) => (
            <span
              key={hero.codeChips[i]}
              aria-hidden="true"
              className={`hero-fade absolute z-20 rounded-full border border-line bg-paper/80 px-3 py-1.5 font-mono text-[0.7rem] text-ink-3 backdrop-blur-sm ${chip.className}`}
              style={{
                "--d": `${700 + i * 90}ms`,
                animation: `chip-float 7s var(--ease-out-expo) ${chip.delay} infinite`,
              }}
            >
              {hero.codeChips[i]}
            </span>
          ))}

          {/* غلاف الدخول (opacity+translate) منفصل عن الإمالة حتى لا يتعارض
              مصدرا الـ transform. الارتفاع 74% ليبقى الاسم فوقه ظاهراً */}
          <div
            className="hero-in relative aspect-[0.78] h-[74%] max-w-[72vw] self-end"
            style={{ "--d": "340ms" }}
          >
            <TiltCard className="glass-frame h-full w-full overflow-hidden rounded-[2rem]">
              <Image
                src="/image/zain-hero.png"
                alt={hero.imageAlt}
                width={1023}
                height={1537}
                priority
                quality={90}
                sizes="(max-width: 640px) 76vw, 400px"
                className="h-full w-full object-cover object-bottom select-none"
              />
            </TiltCard>
          </div>
        </div>

        <div
          className="hero-in mt-7 flex shrink-0 flex-col items-center gap-6"
          style={{ "--d": "520ms" }}
        >
          <p className="max-w-[38ch] text-center font-ar text-lg leading-[1.8] font-medium text-balance text-ink sm:text-xl">
            {hero.tagline[0]}
            <br />
            <span className="text-plum">{hero.tagline[1]}</span>
          </p>

          <span
            aria-hidden="true"
            className="h-10 w-px origin-top bg-ink-3/50"
            style={{ animation: "cue-pulse 2.6s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
}
