"use client";

import { useReveal } from "@/hooks/useReveal";

// يضع data-inview="true" على الحاوية عند دخولها الشاشة.
// الأبناء يتحرّكون عبر CSS وحدها — بلا أي حالة React.
export default function RevealGroup({
  as: Tag = "div",
  threshold = 0.25,
  once = true,
  className = "",
  style,
  children,
}) {
  const ref = useReveal({ threshold, once });

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
