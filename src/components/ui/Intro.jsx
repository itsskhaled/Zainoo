"use client";

import { useEffect, useRef, useState } from "react";
import Star from "@/components/ui/Star";
import StarField from "@/components/ui/StarField";
import { intro } from "@/lib/content";
import { SITE } from "@/lib/config";

// ستارة افتتاحية تُغطّي الشاشة عند فتح الموقع، وتنزاح لأعلى بالنقر.
// الزر يلاحق الماوس على الأجهزة ذات المؤشّر الدقيق، وثابت أسفل الجوال.
// عند الإغلاق يضع data-entered على <html> فيبدأ أنشمين دخول الهيرو.
export default function Intro() {
  const [open, setOpen] = useState(true);
  const btnRef = useRef(null);
  const closedRef = useRef(false);

  const close = () => {
    if (closedRef.current) return;
    closedRef.current = true;
    setOpen(false);
    document.documentElement.style.overflow = "";
    document.documentElement.setAttribute("data-entered", "true");
  };

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  // ملاحقة الماوس — desktop فقط، بتنعيم lerp
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    // نثبّت الأصل أعلى-يسار ونحرّك بالكامل عبر transform (نتفادى تعارض RTL)
    btn.style.left = "0px";
    btn.style.top = "0px";
    btn.style.bottom = "auto";
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.78;
    let cx = tx;
    let cy = ty;

    const loop = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      btn.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY + 46; // أسفل المؤشّر قليلاً حتى لا يغطّيه
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      data-open={open ? "true" : "false"}
      onClick={close}
      className="intro-veil fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-navy px-6"
    >
      <div aria-hidden="true" className="aurora absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="grid-dots absolute inset-0 opacity-[0.15]" />
      <StarField />

      <div className="relative flex h-full flex-col items-center justify-center text-center">
        <div className="intro-line mb-6" style={{ "--d": "0ms" }}>
          <Star className="star-spin size-9 text-gold" />
        </div>

        <p
          className="intro-line font-mono text-[0.7rem] tracking-[0.4em] text-gold"
          style={{ "--d": "150ms" }}
        >
          {intro.eyebrow}
        </p>

        <p
          className="intro-line mt-8 font-ar text-base text-blush/80 sm:text-lg"
          style={{ "--d": "350ms" }}
        >
          {intro.lead}
        </p>

        <div className="mt-3">
          {intro.lines.map((line, i) => (
            <span
              key={line}
              className="intro-line block font-ar text-[clamp(2rem,7vw,4.25rem)] leading-[1.25] font-semibold text-canvas"
              style={{ "--d": `${550 + i * 200}ms` }}
            >
              {line}
            </span>
          ))}
        </div>

        <span
          className="intro-line mt-10 font-display text-3xl tracking-tight text-blush/40"
          style={{ "--d": "1250ms" }}
          dir="ltr"
        >
          {SITE.nameLatin}
        </span>
      </div>

      {/* الزر — يلاحق الماوس (desktop)، ثابت أسفل الجوال */}
      <button
        ref={btnRef}
        type="button"
        aria-label={intro.dismiss}
        onClick={close}
        className="intro-cta group fixed bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-gold/40 bg-gold/10 py-3 ps-3 pe-5 backdrop-blur-md transition-colors duration-300 hover:bg-gold/20"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-gold text-navy">
          <Star className="size-3.5 transition-transform duration-500 group-hover:rotate-180" />
        </span>
        <span className="font-ar text-sm font-semibold text-canvas">
          {intro.cta}
        </span>
      </button>
    </div>
  );
}
