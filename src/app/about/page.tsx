import Image from "next/image";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "About Us" };

export default async function AboutPage() {
  const settings = await getSettings();
  const images = settings.buildingImages?.length ? settings.buildingImages : [settings.heroImageUrl || "/building-1.jpg"];

  return (
    <div>
      <section className="gradient-brand py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-xl text-blue-100">{settings.tagline}</p>
      </section>
      <section className="py-16 container mx-auto px-4 max-w-4xl">
        <h2 className="section-title">Our Story</h2>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Education Hub Chhattisgarh is a premier coaching institute dedicated to academic excellence across Bilaspur, Korba, and Janjgir.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[{ t: "Mission", d: "Empower students with knowledge, skills, and confidence." }, { t: "Vision", d: "Most trusted coaching institute in Chhattisgarh." }, { t: "Goals", d: "Personalized learning and high success rates." }].map(({ t, d }) => (
            <div key={t} className="bg-blue-50 dark:bg-slate-900 p-6 rounded-xl border border-blue-100 dark:border-blue-900">
              <h3 className="font-bold text-blue-700 text-xl mb-2">{t}</h3><p className="text-slate-600 dark:text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16 bg-blue-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center">Our Infrastructure</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {images.map((img, i) => (
              <div key={i} className="relative h-64 rounded-xl overflow-hidden"><Image src={img} alt={`Building ${i + 1}`} fill className="object-cover" unoptimized={img.startsWith("http")} /></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
