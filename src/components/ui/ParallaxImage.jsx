"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// زوم خفيف + إزاحة رأسية حسب موضع العنصر من الشاشة.
// الإزاحة تُكتب في متغيّر CSS: صفر إعادة رسم من React.
export default function ParallaxImage({
  className = "",
  amount = 42, // أقصى إزاحة رأسية بالبكسل — اختلافها بين الصور يصنع العمق
  alt,
  ...imageProps
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      // ‎-1 فوق الشاشة، 0 بمنتصفها، 1 تحتها
      const progress =
        (rect.top + rect.height / 2 - window.innerHeight / 2) /
        window.innerHeight;
      const y = Math.max(-1, Math.min(1, progress)) * amount;
      el.style.setProperty("--py", `${y.toFixed(2)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [amount]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* h-full w-full: تملأ الحاوية سواء مُرِّرت fill أو width/height */}
      <Image
        {...imageProps}
        alt={alt}
        className="parallax-img h-full w-full object-cover"
      />
    </div>
  );
}
