"use client";
import type { ImageLoaderProps } from "next/image";
export default function imageLoader({src,width}:ImageLoaderProps):string {
  if(src==="/logo.jpg")return "/images/brand-96.webp";
  if(!src.startsWith("/images/")||!src.endsWith(".webp"))return src;
  const suffix=width<=480?"-480":width<=960?"-960":"";
  return src.replace(/\.webp$/,`${suffix}.webp`);
}
