import ParallaxImage from "@/components/ui/ParallaxImage";
import RevealGroup from "@/components/ui/RevealGroup";
import Star from "@/components/ui/Star";
import { letter } from "@/lib/content";

const STAGGER = 95; // ms بين سطر والتالي

// ترتيب كل سطر في التسلسل، محسوب بلا تعديل أي متغيّر أثناء الرسم
const TITLE_START = 1; // بعد الـ eyebrow
const BODY_START = TITLE_START + letter.title.length;
const PARA_COUNTS = letter.paragraphs.map((p) => p.length);
const PARA_OFFSETS = PARA_COUNTS.map((_, i) =>
  PARA_COUNTS.slice(0, i).reduce((a, b) => a + b, 0),
);
const TOTAL_BODY = PARA_COUNTS.reduce((a, b) => a + b, 0);

const delay = (order) => ({ "--d": `${order * STAGGER}ms` });

export default function Letter() {
  return (
    <section id="letter" className="relative bg-navy">
      <div className="grid min-h-[100svh] grid-rows-[40svh_auto] lg:grid-cols-2 lg:grid-rows-1">
        {/* الصورة — صفر طبقات فوقها، زوم خفيف يتحرّك مع السكرول */}
        <ParallaxImage
          className="h-full w-full"
          src="/image/zain-04.jpg"
          alt={letter.imageAlt}
          fill
          quality={90}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        {/* الرسالة */}
        <RevealGroup className="lines-3d flex items-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <div className="w-full max-w-[36rem]">
            <p
              className="line-3d font-mono text-[0.7rem] tracking-[0.3em] text-blush/70"
              style={delay(0)}
            >
              <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
              {letter.eyebrow}
            </p>

            <h2 className="mt-7 font-ar text-[clamp(1.75rem,4.2vw,2.75rem)] leading-[1.28] font-semibold text-canvas">
              {letter.title.map((line, i) => (
                <span
                  key={line}
                  className="line-3d"
                  style={delay(TITLE_START + i)}
                >
                  {line}
                </span>
              ))}
            </h2>

            <div className="mt-9 space-y-7">
              {letter.paragraphs.map((lines, pi) => (
                <p
                  key={lines[0]}
                  className="font-body text-[1.02rem] leading-[1.85] text-canvas/85 sm:text-lg sm:leading-[1.9]"
                >
                  {lines.map((line, li) => (
                    <span
                      key={line}
                      className="line-3d"
                      style={delay(BODY_START + PARA_OFFSETS[pi] + li)}
                    >
                      {line}
                    </span>
                  ))}
                </p>
              ))}
            </div>

            <p
              className="line-3d mt-11 flex items-center gap-4 font-ar text-base font-medium text-gold sm:text-lg"
              style={delay(BODY_START + TOTAL_BODY + 1)}
            >
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
              {letter.signature}
            </p>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
