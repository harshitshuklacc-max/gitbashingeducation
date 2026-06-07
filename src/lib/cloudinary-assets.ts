import assets from "./cloudinary-assets.json";

export const CLOUDINARY_ASSETS = assets as {
  logoUrl: string | null;
  heroImageUrl: string | null;
  buildingImages: string[];
};

export function getLogoUrl() {
  return CLOUDINARY_ASSETS.logoUrl || "/logo.svg";
}

export function getHeroImageUrl() {
  return CLOUDINARY_ASSETS.heroImageUrl || "/building-1.svg";
}

export function getBuildingImages() {
  if (CLOUDINARY_ASSETS.buildingImages?.length) return CLOUDINARY_ASSETS.buildingImages;
  return ["/building-1.svg"];
}
