import Star from "@/components/ui/Star";

// طبقة نجوم زخرفية تطفو وتلمع. Server Component: صفر JS، حركة CSS فقط.
// كل نجمة بموضع وحجم ولون وإيقاع مختلف حتى لا تنبض معاً.
const STARS = [
  { top: "12%", start: "8%", size: 22, color: "text-gold/70", dur: "8s", d: "0s" },
  { top: "22%", start: "82%", size: 14, color: "text-lavender/70", dur: "6.5s", d: "1.2s" },
  { top: "58%", start: "5%", size: 16, color: "text-blush/60", dur: "7.5s", d: "2.4s" },
  { top: "70%", start: "90%", size: 26, color: "text-gold/50", dur: "9s", d: "0.6s" },
  { top: "40%", start: "48%", size: 11, color: "text-lavender/50", dur: "5.5s", d: "3s" },
  { top: "85%", start: "40%", size: 18, color: "text-blush/50", dur: "8.5s", d: "1.8s" },
];

export default function StarField({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {STARS.map((s, i) => (
        <Star
          key={i}
          className={`star-float absolute ${s.color}`}
          style={{
            top: s.top,
            insetInlineStart: s.start,
            width: s.size,
            height: s.size,
            "--dur": s.dur,
            "--d": s.d,
          }}
        />
      ))}
    </div>
  );
}
