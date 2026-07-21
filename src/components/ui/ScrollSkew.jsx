"use client";

import { useEffect } from "react";

const MAX_DEG = 4.5; // أقصى ميلان
const FACTOR = 0.2; // حساسية الميلان لسرعة السكرول
const EASE = 0.12; // نعومة الرجوع للاستقامة

// يكتب --skew على :root فقط. أي عنصر يشتغل عليه بإضافة .skew-scroll
export default function ScrollSkew() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let last = window.scrollY;
    let current = 0;
    let raf = 0;
    let running = false;

    const loop = () => {
      const y = window.scrollY;
      const velocity = y - last;
      last = y;

      const target = Math.max(-MAX_DEG, Math.min(MAX_DEG, velocity * FACTOR));
      current += (target - current) * EASE;

      if (Math.abs(current) < 0.01 && velocity === 0) {
        current = 0;
        root.style.setProperty("--skew", "0deg");
        running = false; // يتوقّف تماماً عند السكون — لا حلقة دائمة
        return;
      }

      root.style.setProperty("--skew", `${current.toFixed(3)}deg`);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("scroll", start, { passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      cancelAnimationFrame(raf);
      root.style.removeProperty("--skew");
    };
  }, []);

  return null;
}
