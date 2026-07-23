import RevealGroup from "@/components/ui/RevealGroup";
import WordMark from "@/components/ui/WordMark";
import Star from "@/components/ui/Star";
import { footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-6 pt-20 pb-14 sm:px-10">
      {/* فاصل بتدرّج الوشاح */}
      <div aria-hidden="true" className="sash-line absolute inset-x-0 top-0 h-px" />

      <h2 className="sr-only">{footer.srHeading}</h2>

      {/* صدى لاسم الهيرو — يقفل الدائرة. خارج الحاوية ليأخذ عرض الشاشة */}
      <RevealGroup
        once={false}
        threshold={0.15}
        className="flex justify-center text-center"
      >
        <WordMark className="font-display text-[26vw] leading-[0.85] tracking-[-0.03em] text-canvas/12" />
      </RevealGroup>

      <RevealGroup
        once={false}
        threshold={0.2}
        className="lines-3d mx-auto flex max-w-6xl flex-col items-center text-center"
      >
        <span
          className="line-3d mt-10 flex items-center gap-4"
          style={{ "--d": "110ms" }}
        >
          <span aria-hidden="true" className="h-px w-10 bg-gold/40" />
          <Star className="star-spin size-4 shrink-0 text-gold" />
          <span aria-hidden="true" className="h-px w-10 bg-gold/40" />
        </span>

        <p
          className="line-3d mt-8 font-ar text-base text-canvas/70 sm:text-lg"
          style={{ "--d": "200ms" }}
        >
          {footer.line}
        </p>

        <p
          className="line-3d mt-3 font-mono text-xs tracking-[0.3em] text-canvas/35"
          style={{ "--d": "290ms" }}
          dir="ltr"
        >
          {footer.year}
        </p>
      </RevealGroup>
    </footer>
  );
}
