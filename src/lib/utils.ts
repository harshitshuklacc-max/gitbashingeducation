import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const WHATSAPP = "9098888246";
export const PHONE = "9098888246";
export const INSTAGRAM = "education_hub_korba_bsp_janjgi";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/91${WHATSAPP}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function phoneLink() {
  return `tel:+91${PHONE}`;
}

export function instagramLink() {
  return `https://instagram.com/${INSTAGRAM}`;
}
