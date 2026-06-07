"use client";
import Image from "next/image";
import { getLogoUrl } from "@/lib/cloudinary-assets";
import { AdminLoginForm } from "@/components/forms/admin-login-form";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen gradient-brand flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-blue-600/30 rounded-2xl shadow-2xl shadow-blue-900/30 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image src={getLogoUrl()} alt="Logo" width={72} height={72} className="mx-auto rounded-full bg-zinc-800 border border-blue-600/30 p-2 mb-4" unoptimized />
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
          <p className="text-blue-400 text-sm">Education Hub Chhattisgarh</p>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  );
}
