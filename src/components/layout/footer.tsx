import Link from "next/link";
import Image from "next/image";
import { Instagram, Phone, MapPin, Shield } from "lucide-react";
import { instagramLink, phoneLink, WHATSAPP, INSTAGRAM } from "@/lib/utils";
import { getLogoUrl } from "@/lib/cloudinary-assets";

export function Footer() {
  return (
    <footer className="gradient-brand text-white border-t border-blue-600/30">
      <div className="container mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src={getLogoUrl()} alt="Logo" width={56} height={56} className="rounded-lg bg-zinc-900 p-0.5 object-contain border border-blue-600/30" unoptimized />
            <div>
              <div className="font-bold text-lg">Education Hub Chhattisgarh</div>
              <div className="text-blue-200 text-sm">Your Gateway to Academic Success</div>
            </div>
          </div>
          <p className="text-slate-300 text-sm">Premier coaching institute across Bilaspur, Korba & Janjgir for academic excellence.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-blue-300">Quick Links</h4>
          <div className="space-y-2 text-sm text-slate-300">
            {["/", "/about", "/courses", "/gallery", "/locate-us", "/contact", "/apply"].map((href) => (
              <Link key={href} href={href} className="block hover:text-blue-300 capitalize">{href === "/" ? "Home" : href.slice(1).replace("-", " ")}</Link>
            ))}
            <Link href="/#admin-portal" className="flex items-center gap-2 hover:text-blue-300 text-blue-400"><Shield size={14} /> Admin Portal</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-blue-300">Contact</h4>
          <div className="space-y-2 text-sm text-slate-300">
            <a href={phoneLink()} className="flex items-center gap-2 hover:text-blue-300"><Phone size={16} /> +91 {WHATSAPP}</a>
            <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-300"><Instagram size={16} /> @{INSTAGRAM}</a>
            <p className="flex items-center gap-2"><MapPin size={16} /> Chhattisgarh, India</p>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-blue-300">Branches</h4>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>Mangla Chowk, Bilaspur</li>
            <li>Sarkanda, Bilaspur</li>
            <li>Janjgir</li>
            <li>Korba</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blue-600/30 text-center py-4 text-sm text-slate-400">
        © {new Date().getFullYear()} Education Hub Chhattisgarh. All rights reserved.
      </div>
    </footer>
  );
}
