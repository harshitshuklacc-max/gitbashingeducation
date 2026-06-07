import { getBranches } from "@/lib/data";
import { MapPin, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Locate Us" };

export default async function LocateUsPage() {
  const branches = await getBranches();

  return (
    <div>
      <section className="gradient-brand py-16 text-center text-white"><h1 className="text-4xl font-bold">Locate Us</h1></section>
      <section className="py-16 container mx-auto px-4 space-y-10">
        {branches.map((b) => (
          <div key={b.id} className="grid lg:grid-cols-2 gap-6 bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-blue-100 dark:border-blue-900">
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">{b.name}</h2>
              <p className="flex items-start gap-2 text-slate-600 mb-4"><MapPin className="text-blue-600 shrink-0 mt-1" />{b.address}, {b.city}, {b.state}</p>
              {b.phone && <p className="flex items-center gap-2 mb-4"><Phone className="text-blue-600" size={18} />{b.phone}</p>}
              {b.mapLink && <a href={b.mapLink} target="_blank" rel="noopener noreferrer"><Button><Navigation size={16} /> Get Directions</Button></a>}
            </div>
            {b.mapEmbedUrl ? <iframe src={b.mapEmbedUrl} className="w-full min-h-[300px] border-0" loading="lazy" title={b.name} allowFullScreen /> : <div className="bg-blue-100 flex items-center justify-center min-h-[300px] text-blue-600">Map coming soon</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
