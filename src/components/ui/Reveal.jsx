"use client";

import { useReveal } from "@/hooks/useReveal";

// غلاف صغير بيربط أي عنصر بالـ reveal المعرّف في globals.css
export default function Reveal({
  as: Tag = "div",
  delay,
  className = "",
  children,
  ...rest
}) {
  const ref = useReveal();

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? { transitionDelay: delay } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
