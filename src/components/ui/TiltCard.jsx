"use client";

import { useEffect, useRef } from "react";

const MAX = 7; // أقصى ميلان بالدرجات
const SHIFT_X = 30; // أقصى إزاحة أفقية نحو الماوس (px) — محدودة داخل حدود الاسم
const SHIFT_Y = 20; // أقصى إزاحة رأسية
const EASE = 0.09; // نعومة الملاحقة (أصغر = أبطأ/أنعم)

// الكرت يلاحق الماوس أينما تحرّك داخل الصفحة (لا يشترط الحوم فوقه).
// الإزاحة والميلان محسوبان من موضع الماوس نسبةً لمركز الكرت، ومحدودان.
// يعمل على الأجهزة ذات المؤشّر الدقيق فقط، ويحترم reduced-motion.
export default function TiltCard({ as: Tag = "div", className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let raf = 0;
    // القيم الهدف (نسبة −1..1 من مركز الكرت)، والحالية (بتنعيم)
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let active = false;

    const clamp = (v) => Math.max(-1, Math.min(1, v));

    const loop = () => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // نسبة بُعد الماوس عن مركز الكرت، معايَرة بنصف عرض/ارتفاع الشاشة
      targetX = clamp((mouseX - cx) / (window.innerWidth / 2));
      targetY = clamp((mouseY - cy) / (window.innerHeight / 2));

      curX += (targetX - curX) * EASE;
      curY += (targetY - curY) * EASE;

      el.style.setProperty("--ry", `${(curX * MAX).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-curY * MAX).toFixed(2)}deg`);
      el.style.setProperty("--tx", `${(curX * SHIFT_X).toFixed(1)}px`);
      el.style.setProperty("--ty", `${(curY * SHIFT_Y).toFixed(1)}px`);

      // نُبقي الحلقة تعمل ما دام هناك حركة تُذكر، ثم نتوقّف
      if (
        active ||
        Math.abs(curX - targetX) > 0.001 ||
        Math.abs(curY - targetY) > 0.001
      ) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      active = true;
      start();
    };
    // عند خروج الماوس من النافذة نعيده للمركز بلطف
    const onLeaveWindow = () => {
      active = false;
      mouseX = window.innerWidth / 2;
      mouseY = window.innerHeight / 2;
      start();
    };
    const onEnter = () => el.style.setProperty("--ts", "1.03");
    const onCardLeave = () => el.style.setProperty("--ts", "1");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeaveWindow);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onCardLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeaveWindow);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onCardLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Tag ref={ref} className={`tilt ${className}`}>
      {children}
    </Tag>
  );
}
