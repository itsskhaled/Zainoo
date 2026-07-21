import path from "node:path";
import { fileURLToPath } from "node:url";

// يوجد package-lock.json في المجلد الأعلى (D:\WebApplictions)، فبدون تثبيت الجذر
// يختار Turbopack المجلد الأعلى كـ workspace root، فتنكسر مسارات الـ HMR
// وينهار السيرفر ويدخل المتصفح في حلقة refresh لا نهائية.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: {
    root: projectRoot,
  },
  images: {
    // مطلوبة من Next 16: أي quality خارج هذه القائمة يرجع لأقرب قيمة بصمت
    qualities: [75, 90],
  },
};

export default nextConfig;
