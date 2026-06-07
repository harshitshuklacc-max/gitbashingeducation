import { Phone, MessageCircle } from "lucide-react";
import { phoneLink, whatsappLink } from "@/lib/utils";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a href={whatsappLink("Hi, I want to know about Education Hub Chhattisgarh")} target="_blank" rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 hover:scale-110 transition-all" aria-label="WhatsApp">
        <MessageCircle size={28} />
      </a>
      <a href={phoneLink()} className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg hover:bg-orange-600 hover:scale-110 transition-all" aria-label="Call">
        <Phone size={28} />
      </a>
    </div>
  );
}
