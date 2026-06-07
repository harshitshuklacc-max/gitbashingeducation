"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminNotifications } from "@/components/admin/admin-notifications";
import { LogoutButton } from "@/components/admin/logout-button";
import { getLogoUrl } from "@/lib/cloudinary-assets";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/admin/login") return <>{children}</>;

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <aside className="w-64 bg-black border-r border-blue-600/40 text-white hidden md:flex flex-col shrink-0">
        <div className="p-5 border-b border-blue-600">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src={getLogoUrl()} alt="Logo" width={40} height={40} className="rounded-full bg-white p-1" unoptimized />
            <div><div className="font-bold text-sm">Admin Portal</div><div className="text-xs text-blue-200">Education Hub CG</div></div>
          </Link>
        </div>
        <AdminNav />
        <div className="mt-auto p-4"><LogoutButton /></div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-zinc-900 border-b border-blue-600/30 px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-white">Admin Dashboard</h1>
          <AdminNotifications />
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
