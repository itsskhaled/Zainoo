import { SITE } from "@/lib/config";

const CHARS = SITE.nameLatin.split("");

// كل حرف داخل قناع overflow-hidden، يطلع من تحته بتدرّج زمني.
// dir="ltr" إلزامي: بدونه يرث RTL من الصفحة فتنقلب الحروف.
export default function WordMark({ className = "", step = 65, start = 0 }) {
  return (
    <span aria-hidden="true" dir="ltr" className={`inline-flex ${className}`}>
      {CHARS.map((char, i) => (
        <span key={i} className="char-mask">
          <span className="char" style={{ "--d": `${start + i * step}ms` }}>
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}
