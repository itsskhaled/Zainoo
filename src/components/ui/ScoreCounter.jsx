"use client";

import { useEffect, useRef, useState } from "react";

// بكرة من دورتين: تلفّ دورة كاملة ثم تستقر على الرقم المطلوب
const CYCLES = 2;
const REEL = Array.from({ length: 10 * CYCLES }, (_, i) => i % 10);
const STEP = 100 / REEL.length;
const LAND = 10 * (CYCLES - 1); // فهرس بداية الدورة الأخيرة

const DURATION = 1500;
const STAGGER = 130;

function Reel({ digit, delay, rolling, ready }) {
  const index = ready ? 0 : LAND + digit;

  return (
    <span
      aria-hidden="true"
      className="relative inline-block overflow-hidden align-baseline leading-none"
      style={{ height: "1em" }}
    >
      {/* رقم شفاف يضبط العرض حتى لا يرتجّ التخطيط */}
      <span className="invisible block leading-none">0</span>

      <span
        className="absolute inset-x-0 top-0 flex flex-col"
        style={{
          transform: `translateY(-${index * STEP}%)`,
          transition: rolling
            ? `transform ${DURATION}ms var(--ease-out-expo) ${delay}ms`
            : "none",
        }}
      >
        {REEL.map((d, i) => (
          <span
            key={i}
            className="flex items-center justify-center leading-none"
            style={{ height: "1em" }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function ScoreCounter({ value, className = "" }) {
  const chars = String(value).split("");
  const ref = useRef(null);

  // "settled" = الحالة المرسومة على السيرفر (الرقم النهائي، بلا حركة)
  const [phase, setPhase] = useState("settled");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        // إطار على الصفر بلا انتقال، ثم إطار يبدأ فيه الدوران
        setPhase("ready");
        raf = requestAnimationFrame(() => {
          raf = requestAnimationFrame(() => setPhase("rolling"));
        });
      },
      { threshold: 0.1 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const isDigit = (c) => c >= "0" && c <= "9";
  // ترتيب كل رقم بين الأرقام فقط — يُحسب بلا تعديل أي متغيّر أثناء الرسم
  const order = chars.map((_, i) => chars.slice(0, i).filter(isDigit).length);

  return (
    // dir="ltr" إلزامي: بدونه يرث RTL من الصفحة فتنقلب ترتيب الخانات
    <span
      ref={ref}
      dir="ltr"
      className={`inline-flex tabular-nums ${className}`}
    >
      {chars.map((ch, i) =>
        isDigit(ch) ? (
          <Reel
            key={i}
            digit={Number(ch)}
            delay={order[i] * STAGGER}
            ready={phase === "ready"}
            rolling={phase === "rolling"}
          />
        ) : (
          <span key={i} aria-hidden="true" className="leading-none">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
