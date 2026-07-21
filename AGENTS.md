<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Zainoo — Project Rules

هذا المشروع هو landing page عربية (RTL) للاحتفال بتخرّج **زين / زينو (Zainooo)** من الثانوية العامة.

**قبل أي شغل على الكود، اقرأ `ZAINOO-SKILL.md` (في جذر المشروع) والتزم فيه حرفياً.**
فيه: التوكنز، التايبوغرافي، قواعد RTL، قواعد الحركة (CSS أولاً + GSAP للسكرول فقط)، بنية الملفات، أهداف الأداء، والـ checklist النهائي.

خطوط حمراء سريعة:
- Server Components افتراضياً — `"use client"` فقط للعدّاد وأغلفة GSAP.
- Tailwind v4 عبر `@theme` في `globals.css` — ممنوع `tailwind.config.js`، ممنوع hex داخل الـ components.
- Logical properties فقط (`ps-/pe-/ms-/me-/start-/end-`) — ممنوع `pl-/pr-/ml-/mr-/left-/right-`.
- كل النصوص العربية في `src/lib/content.js` — ممنوع نص داخل JSX.
- ممنوع إضافة أي dependency غير GSAP بدون مبرر مكتوب.