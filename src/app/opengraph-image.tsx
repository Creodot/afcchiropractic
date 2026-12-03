import { defaultOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "AFC Physical Medicine & Chiropractic Centers: all-in-one care to end your chronic pain";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return defaultOgImage();
}
