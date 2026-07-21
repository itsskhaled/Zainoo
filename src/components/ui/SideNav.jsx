"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function SideNav() {
  const [active, setActive] = useState(nav[0].id);

  useEffect(() => {
    // rootMargin ‎-50%/-50% يحوّل منطقة الرصد إلى خط رفيع بمنتصف الشاشة،
    // وthreshold صفر. أي قسم يعبر الخط يصير نشطاً — بغضّ النظر عن طوله.
    // العتبات النسبية لا تصلح هنا: قسم أطول من الشاشة لا يبلغ نسبة تقاطع
    // تُذكر أصلاً، فلا يُفعَّل أبداً.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { threshold: 0, rootMargin: "-50% 0px -50% 0px" },
    );

    for (const item of nav) {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="أقسام الصفحة"
      // mix-blend-difference: يقلب لونه تلقائياً فوق الفاتح والغامق
      className="fixed top-1/2 z-50 hidden -translate-y-1/2 mix-blend-difference lg:block"
      style={{ insetInlineEnd: "1.75rem" }}
    >
      <ul className="flex flex-col items-end gap-5">
        {nav.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                aria-current={isActive ? "true" : undefined}
                className="group flex cursor-pointer items-center gap-3 py-1"
              >
                <span
                  className={`font-ar text-xs tracking-wide text-white transition-opacity duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-40 group-hover:opacity-80"
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`h-px bg-white transition-all duration-300 ${
                    isActive ? "w-9 opacity-100" : "w-4 opacity-40"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
