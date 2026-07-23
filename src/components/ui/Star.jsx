// نجمة الهوية الشخصية — نفس هندسة المكوّن الأصلي، لكن SVG مستقل
// (بلا اعتماد على BaseShape). اللون عبر currentColor فيرث من النص.
export default function Star({ className = "", title, ...props }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : "true"}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M 0 19.034 L 48 19.034 L 48 28.966 L 0 28.966 Z" fill="currentColor" />
      <path
        d="M 0 0 L 48 0 L 48 9.931 L 0 9.931 Z"
        transform="translate(0 19.034) rotate(90 24 5)"
        fill="currentColor"
      />
      <path
        d="M 9 9.534 L 39.621 9.534 L 39.621 38.776 L 9 38.776 Z"
        fill="currentColor"
      />
    </svg>
  );
}
