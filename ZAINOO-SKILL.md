---
name: zainoo-landing
description: |
  الـ Skill المرجعية لبناء وتطوير موقع "زينو" (Zainoo) — landing page احتفالية بتخرّج زين من الثانوية العامة، بمستوى Awwwards.
  شغّلها فوراً عند أي طلب يخص هذا المشروع: إنشاء أو تعديل أي section (Hero, Countdown, Timeline, Gallery, Footer)،
  أي شغل على الألوان/التايبوغرافي/الحركة/الـ RTL، أي component أو page أو layout داخل src/app،
  أو أي طلب فيه كلمات: زينو، زين، تخرج، الثانوية، النتيجة، عدّاد، landing، هيرو، تايم لاين، معرض صور.
  لا تتجاهلها حتى لو الطلب صغير — كل قرار بصري أو تقني بالمشروع مصدره هذا الملف.
---

# Zainoo — Graduation Landing Page

موقع صفحة واحدة (one-page) بالعربي، احتفالاً بتخرّج **زين** من الثانوية العامة.
الاسم يُكتب بالإنجليزي **Zainoo** في العناصر البصرية الكبيرة (display)، وبالعربي **زينو / زين** في النصوص والمحتوى.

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

## 2. الهوية البصرية — أبيض دافئ + بنفسجي التخرّج

الهوية مسحوبة **من بكسلات صورة تخرّج زين مباشرة** (روب كحلي، وشاح بنفسجي متدرّج، ورد لافندر، شرّابة ذهبية). الأقسام تتناوب بين خلفية فاتحة دافئة وخلفيات غامقة (كحلي / حبري) لكسر الإيقاع. تايبوغرافي هو البطل، حركة دقيقة، والذهبي نادر جداً (لمسة واحدة بالصفحة كلها).

### التوكنز — تُعرّف مرة واحدة في `src/app/globals.css`

```css
@import "tailwindcss";

@theme {
  /* Surfaces */
  --color-canvas: #f4f1ec;  /* الخلفية الفاتحة — أبيض دافئ */
  --color-paper:  #ffffff;  /* الكروت والأسطح المرفوعة */
  --color-line:   #e4dfef;  /* الحدود والفواصل */

  /* Ink */
  --color-ink:   #101a38;  /* العناوين */
  --color-ink-2: #3b4668;  /* النص العادي */
  --color-ink-3: #5c6382;  /* الثانوي والـ captions */

  /* Brand — مستخرجة من صورة التخرّج */
  --color-navy:     #1a2a57;  /* الروب — خلفية الأقسام الغامقة */
  --color-purple:   #8b4fc7;  /* أعلى الوشاح */
  --color-violet:   #5a6fd8;  /* أسفل الوشاح */
  --color-lavender: #b9a3e3;  /* الورد */
  --color-lilac:    #dcd2ef;  /* غلاف البوكيه */
  --color-gold:     #c9a24b;  /* الشرّابة و2026 — لمسة نادرة جداً */

  /* مسحوبة من بكسلات الصورة مباشرة */
  --color-blush:      #c9a2d7;  /* حافة الوشاح الفاتحة عند الرقبة */
  --color-blush-soft: #f2e7f5;  /* تخفيفها — خلفية قسم النتيجة */
  --color-plum:       #622e90;  /* أغمق نقطة بالوشاح — للنصوص البارزة */

  /* Type */
  --font-display: var(--font-instrument);
  --font-ar:      var(--font-readex);
  --font-body:    var(--font-plex-ar);
  --font-mono:    var(--font-plex-mono);

  /* Motion */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast: 240ms;
  --dur-base: 640ms;
  --dur-slow: 1100ms;
}
```

**قاعدة صارمة:** ممنوع أي لون hex أو قيمة عشوائية داخل الـ components. كل شيء من التوكنز (`bg-canvas`, `text-ink-2`, `text-plum`, `border-line`). للمزج استخدم `color-mix(in oklab, …)` على التوكنز لا أرقام جديدة.

### التايبوغرافي — أربعة خطوط عبر `next/font/google`

- **عربي (العناوين والحركة):** `Readex Pro` → `--font-ar`.
- **عربي (نصوص الجسم):** `IBM Plex Sans Arabic` (أوزان 300/400/600) → `--font-body`.
- **إنجليزي display:** `Instrument Serif` → `--font-display`. فقط لكلمة **Zainoo** والأرقام الضخمة (المعدّل).
- **mono:** `IBM Plex Mono` → `--font-mono`. لِلمسات الكود (`// النتيجة`, `zain.js`) وثيم البرمجة.
- المقياس: اسم الهيرو يصل `text-[26vw]` (≈ عرض الشاشة إلا ~15%)، بـ `leading-[0.85]` و `tracking-[-0.03em]`. رقم المعدّل `clamp(6rem, 21vw, 14rem)`.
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

## 4. أقسام الصفحة — الحالة الفعلية

الترتيب ثابت. كل section مكوّن مستقل تحت `src/components/sections/`. التنقّل عبر `SideNav` (قائمة جانبية ثابتة بـ `mix-blend-difference` تنقل بـ `scrollIntoView`)، وكل قسم له `id`.

### 1) Hero — `#hero`
- خلفية `Aurora` (radial-gradients، لا blur ضخم) + شبكة نقاط.
- اسم `Zainoo` بحجم `text-[26vw]` يظهر **حرفاً حرفاً** (`WordMark` + قناع overflow) خلف الصورة.
- الصورة المفرّغة داخل **صندوق زجاجي** (`.glass-frame`) — لا تطفو حرّة.
- رقاقات كود صغيرة عائمة (`z-20` فوق الكرت على الموبايل).
- سطران تحتها من `content.js` (الثاني بلون `text-plum`).

### 2) Result — `#result`
- خلفية `blush-soft` (زهري الوشاح الفاتح). غير متناظر: الرقم على طرف، شريط الوشاح العمودي، ثم التهنئة.
- المعدّل بخط display، يعدّ من صفر بأنشمين بكرات (`ScoreCounter`، `dir="ltr"` إلزامي).
- يُتحكَّم به من `config.js`: `RESULT_ANNOUNCED` + `RESULT_SCORE`. قبل الإعلان يظهر `—`.

### 3) Letter — `#letter`
- خلفية كحلي، نصف الشاشة صورة نظيفة (`ParallaxImage`، صفر تعتيم فوقها) ونصفها رسالة.
- الأسطر تظهر **سطراً سطراً** بأنشمين مكعّبي (`.line-3d`: من تحت + ضبابية + `rotateX`).
- النص كأسطر صريحة في `content.js` للتحكّم بمواضع القص.

### 4) FirstLine — `#first-line`
- خلفية فاتحة. محرّر كود يكتب نفسه (`.code-line` بـ `clip-path`) ← سهم متقطّع متحرّك ← بطاقة مُخرَج تُظهر النتائج تباعاً.
- يجسّد «أوّل سطر» من قسم النتيجة.

### 5) Gallery — `#gallery`
- خلفية `ink` (أغمق درجة). شبكة 12 عمود غير متناظرة، كل صورة بسرعة `ParallaxImage` مختلفة (العمق).
- `next/image` إلزامي بـ `sizes` صحيحة و`quality={90}`.
- ⚠️ صور الـ EXIF (183515/183723) تُصرَّح بأبعادها **المدوّرة** — راجع التعليق في `content.js`.

### 6) Footer
- خلفية `ink`، فاصل بتدرّج الوشاح، صدى لاسم `Zainoo` (حرفاً حرفاً)، «صُنع بحبّ لزينو» + السنة.
- **إعادة تشغيل الحركة:** الهيرو والفوتر يستخدمان `once={false}` فتتكرّر حركة الأحرف عند العودة بالسكرول. الـ reset بلا transition (معرّف داخل `[data-inview="true"]` فقط) فلا تُرى حركة عكسية.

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

- `metadata` في `src/app/layout.js`: العنوان، الوصف، `openGraph`، `twitter: summary_large_image`.
- **الصور اتفاقية ملفات لا كود:** `src/app/icon.png` (التبويبة) و`src/app/opengraph-image.jpg` (بطاقة 1200×630 فيها الصورة + الهوية) + `opengraph-image.alt.txt`. Next 16 يلتقطها تلقائياً ويولّد وسوم `og:image` و`twitter:image` بالأبعاد الصحيحة.
- ⚠️ `metadataBase` لسه `https://zainoo.example` — **بدّلها للدومين الحقيقي قبل النشر** وإلا تنكسر روابط المشاركة.
- عنوان `<h1>` واحد فقط في الصفحة (الهيرو).
- `lang="ar"` و `dir="rtl"` على الـ `<html>`.

---

## 7. Accessibility

- تباين النص العادي ≥ 4.5:1 (`--color-ink-2` على `--color-canvas` يمرّ).
- ترتيب العناوين منطقي: `h1` → `h2` لكل section.
- المعدّل: نصّ `sr-only` يقرأ القيمة كاملة، والأرقام المتحرّكة `aria-hidden`.
- كل عنصر تفاعلي له `:focus-visible` واضح (outline بلون `--color-purple`، offset 3px).
- الصور الزخرفية `alt=""`.

---

## 8. بنية الملفات

```
src/
├── app/
│   ├── layout.js              # html lang=ar dir=rtl, fonts, metadata
│   ├── page.js                # Server Component — يركّب الـ sections بالترتيب
│   ├── globals.css            # @theme tokens + base + كل حركات الـ CSS
│   ├── icon.png               # أيقونة التبويبة (قصّة من صورة التخرّج)
│   ├── opengraph-image.jpg    # بطاقة المشاركة 1200×630
│   └── opengraph-image.alt.txt
├── components/
│   ├── sections/              # كلها Server Components
│   │   ├── Hero.jsx  Result.jsx  Letter.jsx
│   │   ├── FirstLine.jsx  Gallery.jsx  Footer.jsx
│   └── ui/                    # "use client" فقط عند اللزوم
│       ├── Aurora.jsx         # server — خلفية الأنشمين
│       ├── WordMark.jsx       # server — الاسم حرفاً حرفاً
│       ├── Reveal.jsx / RevealGroup.jsx  # أغلفة الكشف بالسكرول
│       ├── ScoreCounter.jsx   # عدّاد المعدّل (بكرات)
│       ├── ParallaxImage.jsx  # زوم + إزاحة مع السكرول
│       ├── ScrollSkew.jsx     # ميلان الصفحة (متوازي المستطيلات)
│       └── SideNav.jsx        # القائمة الجانبية + scrollIntoView
├── hooks/
│   └── useReveal.js           # IntersectionObserver مشترك (once/repeat)
└── lib/
    ├── config.js              # النتيجة (RESULT_ANNOUNCED/RESULT_SCORE)، الاسم
    └── content.js             # كل النصوص العربية — مركزية، سهلة التعديل
```

**الحركة كلها في `globals.css`** كـ CSS classes تُشغَّل بـ `data-inview` — لا GSAP مثبّت حتى الآن. الميلان الشامل (`.skew-scroll` على المحتوى) ممنوع على أي عنصر فيه `sticky/fixed` (الـ transform يكسرهما).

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
