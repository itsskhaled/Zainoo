import RevealGroup from "@/components/ui/RevealGroup";
import Star from "@/components/ui/Star";
import { firstLine } from "@/lib/content";

const CHAR_MS = 18; // زمن الحرف الواحد
const GAP = 90; // فاصل بين سطر والتالي
const BLANK = 110; // زمن السطر الفارغ

// كل الحسابات نقيّة: لا تعديل لأي متغيّر أثناء الرسم
const LENS = firstLine.code.map((line) =>
  line.reduce((n, tok) => n + tok.t.length, 0),
);
const DURS = LENS.map((len) => (len === 0 ? BLANK : len * CHAR_MS));
const STARTS = DURS.map(
  (_, i) => DURS.slice(0, i).reduce((a, b) => a + b, 0) + i * GAP,
);
const ENDS = STARTS.map((s, i) => s + DURS[i]);
const LAST_CODE = firstLine.code.reduce((last, l, i) => (l.length ? i : last), 0);

const TOKEN_CLASS = {
  kw: "text-lavender",
  cls: "text-blush",
  str: "text-gold",
  num: "text-blush",
  prop: "text-canvas",
  fn: "text-lavender",
};

export default function FirstLine() {
  return (
    <section id="first-line" className="relative bg-canvas px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <RevealGroup className="lines-3d">
          <p
            className="line-3d font-mono text-[0.7rem] tracking-[0.3em] text-plum/70"
            style={{ "--d": "0ms" }}
          >
            <Star className="star-spin me-2 inline-block size-3.5 align-[-0.15em] text-gold" />
            {firstLine.eyebrow}
          </p>
          <h2
            className="line-3d mt-5 font-ar text-[clamp(1.75rem,4.2vw,2.75rem)] leading-[1.25] font-semibold text-ink"
            style={{ "--d": "95ms" }}
          >
            {firstLine.title}
          </h2>
          <p
            className="line-3d mt-4 max-w-[42ch] font-body text-lg leading-[1.9] text-ink-2"
            style={{ "--d": "190ms" }}
          >
            {firstLine.lead}
          </p>
        </RevealGroup>

        <RevealGroup className="mt-14 grid items-start gap-8 lg:grid-cols-[1.1fr_auto_0.9fr] lg:gap-6">
          {/* المحرّر */}
          <div
            dir="ltr"
            className="overflow-hidden rounded-2xl bg-ink shadow-[0_28px_70px_-20px_rgb(16_26_56_/_0.45)]"
          >
            <div className="flex items-center gap-2 border-b border-canvas/10 px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-blush/50" />
              <span className="size-2.5 rounded-full bg-gold/50" />
              <span className="size-2.5 rounded-full bg-lavender/50" />
              <span className="ms-3 font-mono text-xs text-canvas/45">
                {firstLine.file}
              </span>
            </div>

            <div className="overflow-x-auto px-5 py-6 sm:px-7">
              <pre className="font-mono text-[0.8rem] leading-[2.1] sm:text-sm">
                {firstLine.code.map((line, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="w-4 shrink-0 text-end text-canvas/25 select-none">
                      {i + 1}
                    </span>
                    <code
                      className="code-line block w-fit text-canvas/75"
                      style={{
                        "--d": `${STARTS[i]}ms`,
                        "--dur": `${DURS[i]}ms`,
                      }}
                    >
                      {line.length === 0 ? " " : null}
                      {line.map((tok, ti) => (
                        <span key={ti} className={TOKEN_CLASS[tok.c] ?? ""}>
                          {tok.t}
                        </span>
                      ))}
                      {i === LAST_CODE ? (
                        <span
                          aria-hidden="true"
                          className="caret ms-0.5 inline-block h-[1.05em] w-[0.5ch] translate-y-[0.18em] bg-blush"
                        />
                      ) : null}
                    </code>
                  </div>
                ))}
              </pre>
            </div>
          </div>

          {/* الرابط: من الكود إلى نتيجته */}
          <div className="flex items-center justify-center self-center py-2 lg:w-28 lg:py-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 24"
              fill="none"
              className="w-24 -rotate-90 text-plum/55 lg:w-full lg:rotate-0"
            >
              <path
                d="M118 12 H14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="5 9"
                className="dash-flow"
              />
              <path
                d="M15 5 L5 12 L15 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* المُخرَج */}
          <div className="glass-frame rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-[0.68rem] tracking-[0.28em] text-ink-3">
              {firstLine.outputTitle}
            </p>

            <dl className="mt-6 space-y-5">
              {firstLine.rows.map((row) => (
                <div
                  key={row.label}
                  className="out-row flex items-baseline justify-between gap-4 border-b border-line pb-4"
                  style={{ "--d": `${ENDS[row.line] + 120}ms` }}
                >
                  <dt className="font-ar text-sm text-ink-3">{row.label}</dt>
                  <dd
                    dir={row.ltr ? "ltr" : undefined}
                    className={`font-ar text-lg font-semibold ${
                      row.accent ? "text-purple" : "text-ink"
                    } ${row.ltr ? "tabular-nums" : ""}`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p
              className="out-row mt-7 flex items-center gap-3 font-ar text-lg font-medium text-plum"
              style={{ "--d": `${ENDS[firstLine.finalLine] + 220}ms` }}
            >
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gold" />
              {firstLine.final}
            </p>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
