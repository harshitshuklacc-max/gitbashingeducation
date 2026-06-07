"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, Instagram, Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { instagramLink, phoneLink } from "@/lib/utils";
import { getLogoUrl } from "@/lib/cloudinary-assets";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/gallery", label: "Gallery" },
  { href: "/locate-us", label: "Locate Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [logo, setLogo] = useState(getLogoUrl());
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    fetch("/api/public/settings").then((r) => r.json()).then((d) => { if (d.logoUrl) setLogo(d.logoUrl); });
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-blue-600/40 shadow-lg shadow-blue-900/20">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="Education Hub Chhattisgarh" width={52} height={52} className="rounded-lg bg-zinc-900 p-0.5 object-contain border border-blue-600/30" unoptimized />
          <div className="hidden sm:block text-white">
            <div className="font-bold text-lg leading-tight">Education Hub Chhattisgarh</div>
            <div className="text-xs text-blue-300">Your Gateway to Academic Success</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-slate-200 hover:bg-blue-600/20 hover:text-blue-300 rounded-lg text-sm font-medium transition-colors">
              {item.label}
            </Link>
          ))}
          <Link href="/#admin-portal" className="px-3 py-2 text-blue-400 hover:bg-blue-600/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-1">
            <Shield size={16} /> Admin
          </Link>
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-200 hover:bg-blue-600/20 hover:text-blue-300 rounded-lg"><Instagram size={20} /></a>
          <a href={phoneLink()} className="p-2 text-slate-200 hover:bg-blue-600/20 hover:text-blue-300 rounded-lg"><Phone size={20} /></a>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-2 text-slate-200 hover:bg-blue-600/20 hover:text-blue-300 rounded-lg">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link href="/apply"><Button size="sm">Apply Now</Button></Link>
        </div>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="lg:hidden bg-zinc-900 border-t border-blue-600/30 px-4 pb-4">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-2 text-slate-200 hover:text-blue-300">{item.label}</Link>
          ))}
          <Link href="/#admin-portal" onClick={() => setOpen(false)} className="block py-2 text-blue-400 hover:text-blue-300 flex items-center gap-2"><Shield size={16} /> Admin Portal</Link>
          <Link href="/apply" onClick={() => setOpen(false)} className="block mt-2"><Button className="w-full">Apply Now</Button></Link>
        </div>
      )}
    </header>
  );
}
