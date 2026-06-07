import prisma from "./db";
import { getSettings } from "./settings";
import { getBuildingImages, getHeroImageUrl } from "./cloudinary-assets";

const DEFAULT_BRANCHES = [
  { id: "b1", name: "Education Hub Chhattisgarh – Mangla Chowk Branch", address: "Above Bank of India, Mangla Chowk", city: "Bilaspur", state: "Chhattisgarh", phone: "9098888246", mapLink: "https://maps.google.com/?q=Mangla+Chowk+Bilaspur", mapEmbedUrl: "https://maps.google.com/maps?q=Mangla+Chowk+Bilaspur&output=embed", isActive: true, sortOrder: 1 },
  { id: "b2", name: "Education Hub Chhattisgarh – Sarkanda Branch", address: "Vasudev Complex, Sarkanda", city: "Bilaspur", state: "Chhattisgarh", phone: "9098888246", mapLink: "https://maps.google.com/?q=Sarkanda+Bilaspur", mapEmbedUrl: "https://maps.google.com/maps?q=Sarkanda+Bilaspur&output=embed", isActive: true, sortOrder: 2 },
  { id: "b3", name: "Education Hub Chhattisgarh – Janjgir Branch", address: "DD Plaza", city: "Janjgir", state: "Chhattisgarh", phone: "9098888246", mapLink: "https://maps.google.com/?q=DD+Plaza+Janjgir", mapEmbedUrl: "https://maps.google.com/maps?q=DD+Plaza+Janjgir&output=embed", isActive: true, sortOrder: 3 },
  { id: "b4", name: "Education Hub Chhattisgarh – Korba Branch", address: "RP Nagar", city: "Korba", state: "Chhattisgarh", phone: "9098888246", mapLink: "https://maps.google.com/?q=RP+Nagar+Korba", mapEmbedUrl: "https://maps.google.com/maps?q=RP+Nagar+Korba&output=embed", isActive: true, sortOrder: 4 },
];

export async function getHomeData() {
  try {
    const [settings, courses, branches, gallery, announcements, testimonials] = await Promise.all([
      getSettings(),
      prisma.course.findMany({ where: { isActive: true }, take: 6, orderBy: { sortOrder: "asc" } }),
      prisma.branch.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
      prisma.galleryItem.findMany({ where: { isActive: true, type: "image" }, take: 8, orderBy: { sortOrder: "asc" } }),
      prisma.announcement.findMany({ where: { isActive: true }, take: 5, orderBy: { createdAt: "desc" } }),
      prisma.testimonial.findMany({ where: { isActive: true }, take: 6, orderBy: { sortOrder: "asc" } }),
    ]);
    return { settings, courses, branches: branches.length ? branches : DEFAULT_BRANCHES, gallery, announcements, testimonials };
  } catch {
    const settings = await getSettings().catch(() => ({
      id: "default", siteName: "Education Hub Chhattisgarh", tagline: "Your Gateway to Academic Success",
      logoUrl: null, heroImageUrl: null, buildingImages: [] as string[], phone: "9098888246", whatsapp: "9098888246",
      instagram: "education_hub_korba_bsp_janjgi", email: null, footerText: null, aboutPreview: null,
      heroTitle: "Education Hub Chhattisgarh", heroSubtitle: "Best coaching institute across Chhattisgarh.", updatedAt: new Date(),
    }));
    return { settings, courses: [], branches: DEFAULT_BRANCHES, gallery: [], announcements: [], testimonials: [] };
  }
}

export async function getBranches() {
  try {
    const branches = await prisma.branch.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
    return branches.length ? branches : DEFAULT_BRANCHES;
  } catch {
    return DEFAULT_BRANCHES;
  }
}

export async function getCourses() {
  try {
    return await prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
  } catch {
    return [];
  }
}

export async function getGallery() {
  try {
    return await prisma.galleryItem.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
  } catch {
    return [];
  }
}

export async function getApplyData() {
  try {
    const [courses, branches] = await Promise.all([
      prisma.course.findMany({ where: { isActive: true }, orderBy: { title: "asc" } }),
      prisma.branch.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    ]);
    return { courses, branches: branches.length ? branches : DEFAULT_BRANCHES };
  } catch {
    return { courses: [], branches: DEFAULT_BRANCHES };
  }
}
