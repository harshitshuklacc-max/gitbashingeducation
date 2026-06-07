"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, MessageSquare, Image, BookOpen, MapPin, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/gallery", label: "Gallery", icon: Image },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/branches", label: "Branches", icon: MapPin },
  { href: "/admin/ai-generator", label: "AI Generator", icon: Sparkles },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex-1 p-3 space-y-1">
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", path === href ? "bg-blue-800 text-white" : "text-blue-100 hover:bg-blue-600")}>
          <Icon size={18} />{label}
        </Link>
      ))}
    </nav>
  );
}
