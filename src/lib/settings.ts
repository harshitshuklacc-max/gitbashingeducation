import prisma from "./db";
import { CLOUDINARY_ASSETS } from "./cloudinary-assets";

const DEFAULT_SETTINGS = {
  id: "default",
  siteName: "Education Hub Chhattisgarh",
  tagline: "Your Gateway to Academic Success",
  logoUrl: CLOUDINARY_ASSETS.logoUrl,
  heroImageUrl: CLOUDINARY_ASSETS.heroImageUrl,
  buildingImages: CLOUDINARY_ASSETS.buildingImages,
  phone: "9098888246",
  whatsapp: "9098888246",
  instagram: "education_hub_korba_bsp_janjgi",
  email: null as string | null,
  footerText: null as string | null,
  aboutPreview: null as string | null,
  heroTitle: "Education Hub Chhattisgarh",
  heroSubtitle: "Best coaching institute for competitive exams & academic excellence across Chhattisgarh.",
  updatedAt: new Date(),
};

export async function createNotification(type: string, title: string, message: string, link?: string) {
  return prisma.notification.create({ data: { type, title, message, link } });
}

export async function getUnreadCount() {
  return prisma.notification.count({ where: { isRead: false } });
}

export async function getSettings() {
  try {
    let settings = await prisma.websiteSettings.findUnique({ where: { id: "default" } });
    if (!settings) {
      settings = await prisma.websiteSettings.create({
        data: {
          id: "default",
          logoUrl: CLOUDINARY_ASSETS.logoUrl,
          heroImageUrl: CLOUDINARY_ASSETS.heroImageUrl,
          buildingImages: CLOUDINARY_ASSETS.buildingImages,
        },
      });
    }
    if (!settings.logoUrl && CLOUDINARY_ASSETS.logoUrl) settings.logoUrl = CLOUDINARY_ASSETS.logoUrl;
    if (!settings.heroImageUrl && CLOUDINARY_ASSETS.heroImageUrl) settings.heroImageUrl = CLOUDINARY_ASSETS.heroImageUrl;
    if (!settings.buildingImages?.length && CLOUDINARY_ASSETS.buildingImages?.length) {
      settings.buildingImages = CLOUDINARY_ASSETS.buildingImages;
    }
    return settings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}
