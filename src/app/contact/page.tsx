import { getBranches } from "@/lib/data";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Card } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { phoneLink, whatsappLink, instagramLink, INSTAGRAM } from "@/lib/utils";
import { Phone, MessageCircle, Instagram, MapPin } from "lucide-react";

export const metadata = { title: "Contact Us" };

export default async function ContactPage() {
  const branches = await getBranches();

  return (
    <div>
      <section className="gradient-brand py-16 text-center text-white"><h1 className="text-4xl font-bold">Contact Us</h1></section>
      <section className="py-16 container mx-auto px-4 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="section-title">Get In Touch</h2>
          <div className="space-y-4 mb-8">
            <a href={phoneLink()} className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-slate-900 rounded-xl"><Phone className="text-blue-600" /> +91 9098888246</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-green-50 dark:bg-slate-900 rounded-xl"><MessageCircle className="text-green-600" /> WhatsApp: 9098888246</a>
            <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-slate-900 rounded-xl"><Instagram className="text-pink-600" /> @{INSTAGRAM}</a>
          </div>
          <div className="flex gap-3 mb-8">
            <a href={phoneLink()}><Button variant="call"><Phone size={16} /> Call Now</Button></a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Button variant="whatsapp"><MessageCircle size={16} /> WhatsApp</Button></a>
          </div>
          <Card className="p-6"><InquiryForm /></Card>
        </div>
        <div>
          <h2 className="section-title">Our Branches</h2>
          {branches.map((b) => (
            <div key={b.id} className="mb-6 p-5 border border-blue-100 dark:border-blue-900 rounded-xl">
              <h3 className="font-bold flex items-center gap-2"><MapPin size={18} className="text-blue-600" />{b.name}</h3>
              <p className="text-sm text-slate-600 mt-2">{b.address}, {b.city}, {b.state}</p>
              {b.mapEmbedUrl && <iframe src={b.mapEmbedUrl} className="w-full h-48 mt-3 rounded-lg border-0" loading="lazy" title={b.name} />}
              {b.mapLink && <a href={b.mapLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm font-medium mt-2 inline-block">Directions →</a>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
