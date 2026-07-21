---
name: zainoo-landing
description: |
  الـ Skill المرجعية لبناء وتطوير موقع "زينو" (Zainooo) — landing page احتفالية بتخرّج زين من الثانوية العامة، بمستوى Awwwards.
  شغّلها فوراً عند أي طلب يخص هذا المشروع: إنشاء أو تعديل أي section (Hero, Countdown, Timeline, Gallery, Footer)،
  أي شغل على الألوان/التايبوغرافي/الحركة/الـ RTL، أي component أو page أو layout داخل src/app،
  أو أي طلب فيه كلمات: زينو، زين، تخرج، الثانوية، النتيجة، عدّاد، landing، هيرو، تايم لاين، معرض صور.
  لا تتجاهلها حتى لو الطلب صغير — كل قرار بصري أو تقني بالمشروع مصدره هذا الملف.
---

# Zainooo — Graduation Landing Page

موقع صفحة واحدة (one-page) بالعربي، احتفالاً بتخرّج **زين** من الثانوية العامة.
الاسم يُكتب بالإنجليزي **Zainooo** في العناصر البصرية الكبيرة (display)، وبالعربي **زينو / زين** في النصوص والمحتوى.

**المعيار:** لو الصفحة مش قابلة تتقدّم على Awwwards، فهي مش خالصة. التفاصيل الصغيرة هي المشروع.

---

## 1. الستاك — غير قابل للتفاوض

| البند | القرار |
|---|---|
| Framework | Next.js **16.2.10** — App Router، JS (مش TS)، `reactCompiler: true` مفعّل |
| React | 19.2.4 |
| Styling | **Tailwind CSS v4** فقط — عبر `@import "tailwindcss"` و `@theme` في `globals.css`. ممنوع `tailwind.config.js` |
| Animation | **CSS/Tailwind أولاً**. GSAP + ScrollTrigger **فقط** للـ scroll storytelling اللي CSS ما بتقدر تعمله |
| ممنوع | framer-motion، Lenis، أي UI library، أي CSS-in-JS، أي state manager |

> ⚠️ Next 16 فيه breaking changes عن معرفتك المدرّبة. قبل كتابة أي كود يخص routing/metadata/params/caching اقرأ الدليل المعني من `node_modules/next/dist/docs/`. لا تفترض.

---

## 2. الهوية البصرية — Minimal أبيض فاخر

أبيض ناصع، مساحات فاضية كبيرة، تايبوغرافي هو البطل، حركة micro دقيقة. صفر gradients صارخة، صفر ظلال ثقيلة، صفر ألوان زيادة.

### التوكنز — تُعرّف مرة واحدة في `src/app/globals.css`

```css
@import "tailwindcss";

@theme {
  /* Surfaces */
  --color-canvas:  #FBFAF8;  /* الخلفية الأساسية — أبيض دافئ مش #fff */
  --color-paper:   #FFFFFF;  /* الكروت والأسطح المرفوعة */
  --color-line:    #E8E4DE;  /* الحدود والفواصل */

  /* Ink */
  --color-ink:     #14110F;  /* العناوين */
  --color-ink-2:   #4A4440;  /* النص العادي */
  --color-ink-3:   #8A827B;  /* الثانوي والـ captions */

  /* Accent — يُستخدم بخِسّة: لمسة واحدة لكل section كحد أقصى */
  --color-accent:  #A67C52;  /* بيج ذهبي هادئ */

  /* Type */
  --font-ar:       var(--font-ibm-arabic);
  --font-display:  var(--font-instrument);

  /* Motion */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast: 240ms;
  --dur-base: 640ms;
  --dur-slow: 1100ms;
}
```

**قاعدة صارمة:** ممنوع أي لون hex أو قيمة عشوائية داخل الـ components. كل شيء من التوكنز (`bg-canvas`, `text-ink-2`, `border-line`).

### التايبوغرافي

- **عربي:** `IBM Plex Sans Arabic` عبر `next/font/google` (أوزان 300/400/600). هذا هو خط كل النصوص.
- **إنجليزي display:** `Instrument Serif` — فقط لكلمة **Zainooo** والأرقام الضخمة (العدّاد، سنوات الـ timeline).
- المقياس: Hero يوصل `clamp(4rem, 14vw, 13rem)`، بـ `leading-[0.85]` و `tracking-[-0.03em]`.
- النص العربي الطويل: `max-w-[58ch]`، `leading-[1.9]`، `text-ink-2`.

### RTL — إلزامي

```jsx
// src/app/layout.js
<html lang="ar" dir="rtl">
```

- استخدم **logical properties** حصراً: `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `text-end`.
- **ممنوع** `pl-`, `pr-`, `ml-`, `mr-`, `left-`, `right-`, `text-left`, `text-right`.
- الأرقام العربية-الهندية ممنوعة — استخدم الأرقام اللاتينية (0-9) للعدّاد والتواريخ.

---

## 3. الحركة

**القاعدة:** أي حركة تُبنى بـ CSS/Tailwind أولاً. GSAP يدخل فقط لما تحتاج ScrollTrigger (pin، scrub، timeline مربوط بالسكرول).

### CSS — للـ reveal العادي
Intersection Observer بسيط في hook واحد مشترك، يضيف `data-inview="true"`، والـ CSS يتكفّل بالباقي:

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity var(--dur-base) var(--ease-out-expo),
              transform var(--dur-base) var(--ease-out-expo);
}
[data-reveal][data-inview="true"] { opacity: 1; transform: none; }
```

### GSAP — القواعد
- Client component فقط، `"use client"` في أضيق نطاق ممكن.
- استيراد ديناميكي داخل `useEffect` حتى ما يدخل الـ initial bundle:
  ```js
  const { gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  ```
- **دائماً** استخدم `gsap.context()` مع cleanup في `useEffect` (React 19 StrictMode بيشغّل الإيفكت مرتين).
- حرّك فقط `transform` و `opacity`. ممنوع تحريك `width/height/top/left`.
- **ممنوع** حركة على الـ Hero عند الـ load — الـ Hero لازم يكون مرسوم فوراً (LCP).

### احترام تفضيل المستخدم
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
وفي GSAP: `gsap.matchMedia()` مع `(prefers-reduced-motion: no-preference)`.

---

## 4. أقسام الصفحة

الترتيب ثابت. كل section مكوّن مستقل تحت `src/components/sections/`.

### 1) Hero + العدّاد
- **Server Component** بالكامل ما عدا العدّاد.
- `Zainooo` بخط الـ display بحجم ضخم، `min-h-[100svh]` (مش `100vh` — عشان الموبايل).
- تحته سطر عربي هادئ: مثال — «رحلة اثنتا عشرة سنة… وصلت.»
- **العدّاد:** client component صغير معزول، يعدّ لموعد إعلان النتائج.
  - تاريخ الهدف يُمرّر كـ prop من الأب، ثابت في `src/lib/config.js`.
  - `suppressHydrationWarning` على النص المتغيّر، وحالة أولية = القيمة المحسوبة على السيرفر لتفادي hydration mismatch.
  - بعد انتهاء العدّاد → يتبدّل لرسالة تهنئة (بدون إيموجي — استخدم تايبوغرافي).
  - الأرقام بـ `tabular-nums` عشان ما ترجّ.
- Scroll cue في الأسفل: خط رفيع 1px بحركة نبض بطيئة.

### 2) Timeline — رحلة الثانوية
- ScrollTrigger مع `pin` أفقي أو reveal عمودي متدرّج.
- محطات: بداية الصف الأول ثانوي → التوجيهي → الامتحانات → النتيجة.
- كل محطة: سنة بخط display + عنوان عربي + سطرين.
- الخط الواصل يُرسم بـ `scaleY` مربوط بـ `scrub: 1`.

### 3) معرض الصور — الذكريات
- `next/image` إلزامي، مع `sizes` صحيحة.
- Grid غير منتظم (masonry-ish) بـ CSS grid + `grid-row: span`.
- Parallax خفيف جداً: `translateY` ±40px بـ `scrub`. لا أكثر.
- كل صورة: `alt` عربي وصفي حقيقي.

### 4) Footer
- سطر واحد: «صُنع بحب لزينو» + السنة.
- بدون روابط سوشيال إلا لو طُلبت.

---

## 5. الأداء — أهداف صارمة

| المقياس | الهدف |
|---|---|
| LCP | < 1.2s |
| CLS | 0 |
| INP | < 200ms |
| JS المُرسل للعميل | < 90KB gzipped |

القواعد:
- الافتراضي **Server Component**. `"use client"` فقط على: العدّاد، وأي غلاف GSAP.
- كل الصور عبر `next/image` بـ `width/height` أو `fill` + حاوية بـ aspect-ratio → صفر CLS.
- الخطوط عبر `next/font/google` مع `display: "swap"` و `subsets` صحيحة (`arabic` / `latin`) → صفر FOUT وصفر طلب خارجي.
- GSAP يُحمّل ديناميكياً فقط.
- ممنوع أي مكتبة جديدة بدون مبرر مكتوب في الرد.
- قبل ما تقول "خلص": `npm run build` لازم ينجح، و`npm run lint` نظيف.

---

## 6. SEO والمشاركة

```js
// src/app/layout.js
export const metadata = {
  metadataBase: new URL("https://zainoo.example"), // بدّلها للدومين الحقيقي
  title: "زينو | مبروك التخرج",
  description: "احتفالاً بتخرّج زين من الثانوية العامة — رحلة، ذكريات، وبداية جديدة.",
  openGraph: {
    type: "website",
    locale: "ar_AR",
    title: "زينو | مبروك التخرج",
    description: "احتفالاً بتخرّج زين من الثانوية العامة.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "مبروك التخرج يا زينو" }],
  },
  twitter: { card: "summary_large_image" },
};
```

- `og.jpg` لازم تكون موجودة في `public/` — بنفس هوية الموقع (أبيض + Zainooo بخط الـ display).
- عنوان `<h1>` واحد فقط في الصفحة (الهيرو).
- `lang="ar"` و `dir="rtl"` على الـ `<html>`.

---

## 7. Accessibility

- تباين النص العادي ≥ 4.5:1 (`--color-ink-2` على `--color-canvas` يمرّ).
- ترتيب العناوين منطقي: `h1` → `h2` لكل section.
- العدّاد: `aria-live="polite"` على الحاوية، و`aria-label` عربي واضح للأرقام.
- كل عنصر تفاعلي له `:focus-visible` واضح (outline بلون accent، offset 3px).
- الصور الزخرفية `alt=""`.

---

## 8. بنية الملفات

```
src/
├── app/
│   ├── layout.js          # html lang=ar dir=rtl, fonts, metadata
│   ├── page.js            # Server Component — يركّب الـ sections بالترتيب
│   └── globals.css        # @theme tokens + base + reveal + reduced-motion
├── components/
│   ├── sections/
│   │   ├── Hero.jsx       # server
│   │   ├── Countdown.jsx  # "use client"
│   │   ├── Timeline.jsx   # "use client" (GSAP)
│   │   ├── Gallery.jsx    # server + غلاف parallax client
│   │   └── Footer.jsx     # server
│   └── ui/                # عناصر صغيرة مشتركة (Section, Eyebrow, Reveal)
├── hooks/
│   └── useReveal.js       # IntersectionObserver مشترك
└── lib/
    ├── config.js          # تاريخ النتيجة، الاسم، روابط
    └── content.js         # كل النصوص العربية — مركزية، سهلة التعديل
```

**قاعدة:** ممنوع نص عربي مكتوب داخل الـ JSX مباشرة. كل النصوص من `src/lib/content.js` حتى تعديل الكلام ما يحتاج لمس الكود.

---

## 9. Checklist قبل تسليم أي شغل

- [ ] `npm run build` ناجح، `npm run lint` نظيف
- [ ] صفر `pl-/pr-/ml-/mr-/left-/right-` — كلها logical
- [ ] صفر hex عشوائي — كله توكنز
- [ ] `"use client"` على أقل عدد ممكن من الملفات
- [ ] الهيرو يظهر بدون انتظار أي JS
- [ ] `prefers-reduced-motion` محترم
- [ ] الصور كلها `next/image` مع `alt` عربي
- [ ] مُجرّب على عرض 375px و 1440px
- [ ] `h1` واحد فقط

---

## 10. أفكار تطوير — اقترحها بشكل استباقي

- **زر مشاركة** يولّد صورة تهنئة (OG ديناميكي عبر `next/og`) باسم زينو ونتيجتها.
- **قسم رسائل** من العائلة والصديقات (JSON ثابت، أو Route Handler + KV لو صار في backend).
- **وضع ليلي** — نفس التوكنز بقيم معكوسة، يعمل بـ `@media (prefers-color-scheme: dark)` بدون JS.
- **صوت خفيف** عند انتهاء العدّاد — بعد أول تفاعل فقط (Web Audio).
- **View Transitions API** بين الأقسام — مدعوم في Next 16، بديل أنظف من GSAP لبعض الحالات.
- **PWA خفيف** حتى تقدر زينو تحفظ الموقع على شاشة الموبايل.
