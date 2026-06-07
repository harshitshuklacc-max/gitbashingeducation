import { getGallery } from "@/lib/data";
import Image from "next/image";

export const metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const items = await getGallery();
  const images = items.filter((i) => i.type === "image");
  const videos = items.filter((i) => i.type === "video");

  return (
    <div>
      <section className="gradient-brand py-16 text-center text-white"><h1 className="text-4xl font-bold">Gallery</h1></section>
      <section className="py-16 container mx-auto px-4">
        <h2 className="section-title">Photos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {images.length ? images.map((g) => (
            <div key={g.id} className="relative aspect-square rounded-xl overflow-hidden"><Image src={g.url} alt={g.title || "Gallery"} fill className="object-cover" unoptimized /></div>
          )) : (
            <div className="relative col-span-2 md:col-span-4 aspect-video rounded-xl overflow-hidden"><Image src="/building-1.jpg" alt="Education Hub Building" fill className="object-cover" /></div>
          )}
        </div>
        {videos.length > 0 && (<><h2 className="section-title">Videos</h2><div className="grid md:grid-cols-2 gap-6">{videos.map((v) => (
          <div key={v.id} className="rounded-xl overflow-hidden"><video src={v.url} controls className="w-full" /></div>
        ))}</div></>)}
      </section>
    </div>
  );
}
