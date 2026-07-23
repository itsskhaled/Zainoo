import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import RevealGroup from "@/components/ui/RevealGroup";
import Star from "@/components/ui/Star";
import { gallery } from "@/lib/content";

// تخطيط غير متناظر: كل صورة بمقاسها وموضعها وسرعة parallax مختلفة.
// اختلاف السرعات هو ما يصنع الإحساس بالعمق.
// الصفوف مثبّتة صراحةً والهوامش موجبة فقط — الهامش السالب مع تقاطع
// الأعمدة هو ما سبّب تسلّق الصورة الثالثة فوق الأولى.
const LAYOUT = [
  {
    cell: "lg:col-start-1 lg:col-span-7 lg:row-start-1",
    ratio: "aspect-[4/5]",
    amount: 28,
    sizes: "(max-width: 1024px) 100vw, 55vw",
  },
  {
    cell: "lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:mt-28",
    ratio: "aspect-[3/4]",
    amount: 58,
    sizes: "(max-width: 1024px) 100vw, 32vw",
  },
  {
    cell: "lg:col-start-6 lg:col-span-7 lg:row-start-2 lg:mt-10",
    ratio: "aspect-[4/5]",
    amount: 40,
    sizes: "(max-width: 1024px) 100vw, 55vw",
  },
  // الصورة المشتركة: شريط سينمائي بعرض الشبكة كاملة — معالجة مختلفة عمداً
  {
    cell: "lg:col-start-1 lg:col-span-12 lg:row-start-3 lg:mt-24",
    ratio: "aspect-[16/9]",
    amount: 22,
    sizes: "100vw",
  },
  // زين في الشارع — عمودية طويلة تملأ يسار الصف الثاني، تُوازن الصورة 03
  {
    cell: "lg:col-start-1 lg:col-span-4 lg:row-start-2 lg:mt-40",
    ratio: "aspect-[3/4]",
    amount: 50,
    sizes: "(max-width: 1024px) 100vw, 32vw",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-ink px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <RevealGroup className="lines-3d">
          <p
            className="line-3d font-mono text-[0.7rem] tracking-[0.3em] text-blush/70"
            style={{ "--d": "0ms" }}
          >
            <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
            {gallery.eyebrow}
          </p>
          <h2
            className="line-3d mt-5 font-ar text-[clamp(1.75rem,4.2vw,2.75rem)] leading-[1.25] font-semibold text-canvas"
            style={{ "--d": "95ms" }}
          >
            {gallery.title}
          </h2>
        </RevealGroup>

        <div className="mt-16 grid gap-y-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          {gallery.items.map((item, i) => {
            const l = LAYOUT[i];
            return (
              <Reveal
                as="figure"
                key={item.src}
                delay={`${i * 120}ms`}
                className={l.cell}
              >
                <ParallaxImage
                  className={`${l.ratio} w-full rounded-2xl ring-1 ring-canvas/10`}
                  amount={l.amount}
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  quality={90}
                  sizes={l.sizes}
                />

                <figcaption className="mt-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-blush/60">
                    {item.n}
                  </span>
                  <span className="h-px flex-1 bg-canvas/15" />
                  <span className="font-ar text-sm text-canvas/70">
                    {item.caption}
                  </span>
                </figcaption>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
