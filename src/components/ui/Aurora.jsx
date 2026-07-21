// خلفية أنشمين — طبقة واحدة فيها radial-gradients مكدّسة، بحركة انجراف بطيئة.
// Server Component: صفر JS، وما بتأخّر رسم الهيرو.
export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="aurora absolute inset-0 will-change-transform"
        style={{ animation: "aurora-drift 34s ease-in-out infinite" }}
      />
    </div>
  );
}
