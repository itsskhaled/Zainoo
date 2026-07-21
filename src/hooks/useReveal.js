"use client";

import { useEffect, useRef } from "react";

// IntersectionObserver مشترك: يضع data-inview="true" والـ CSS يتكفّل بالباقي.
// once=false: يعيد الضبط عند خروج العنصر بالكامل، فتتكرّر الحركة عند العودة.
export function useReveal({ threshold = 0.2, once = true } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= threshold) {
            el.dataset.inview = "true";
            if (once) io.unobserve(el);
          } else if (!once && !entry.isIntersecting) {
            // الخروج التام فقط — لا نعيد الضبط والعنصر ما زال مرئياً جزئياً
            el.dataset.inview = "false";
          }
        }
      },
      { threshold: [0, threshold], rootMargin: "0px 0px -10% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);

  return ref;
}
