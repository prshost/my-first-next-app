
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // cacheComponents: true,
  // partialPrefetching: true,

  experimental: {
    serverActions: {
      // حداکثر حجم فایل ۲ مگابایت است؛ کمی فضای اضافه برای سایر بخشهای فرم در نظر میگیریم
      bodySizeLimit: "3mb",
    },
  },
  images: {
    // برای تصاویر محلی در public نیازی به تنظیم نیست.
    // اگر بعداً تصاویر را از یک سرویس ابری نمایش دهیم، دامنهٔ آن را اینجا اضافه میکنیم:
    // remotePatterns: [{ protocol: "https", hostname: "your-bucket.example.com" }],
  },
  
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;