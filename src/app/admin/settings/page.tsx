"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Cloud, Upload } from "lucide-react";

export default function SettingsAdmin() {
  const [settings, setSettings] = useState<Record<string, string | string[]>>({});
  const [saved, setSaved] = useState(false);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => { fetch("/api/settings").then((r) => r.json()).then(setSettings); }, []);

  async function save(data?: Record<string, unknown>) {
    const body = data || settings;
    await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  async function uploadFile(e: React.ChangeEvent<HTMLInputElement>, field: string, folder: string) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!data.url) { alert(data.error || "Upload failed"); return; }

    const next = { ...settings, [field]: data.url };
    if (field === "heroImageUrl") {
      const imgs = Array.isArray(settings.buildingImages) ? [...settings.buildingImages] : [];
      if (!imgs.includes(data.url)) imgs.unshift(data.url);
      next.buildingImages = imgs;
    }
    setSettings(next);
    await save(next);
    alert(field === "logoUrl" ? "Logo uploaded!" : "Building photo uploaded!");
  }

  async function syncCloudinary() {
    setSyncing(true);
    const res = await fetch("/api/cloudinary/sync", { method: "POST" });
    const data = await res.json();
    setSyncing(false);
    if (data.urls) {
      const next = { ...settings, logoUrl: data.urls.logoUrl, heroImageUrl: data.urls.heroImageUrl, buildingImages: data.urls.buildingImages };
      setSettings(next);
      await save(next);
      alert("Uploaded to Cloudinary!");
    } else alert(data.error || "Put logo.png & building-1.jpg in public folder first, or use Upload buttons above");
  }

  const logo = (settings.logoUrl as string) || "";
  const hero = (settings.heroImageUrl as string) || "";

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">Website Settings</h2>

      <div className="bg-blue-50 dark:bg-slate-900 border border-blue-200 rounded-xl p-6 mb-6 max-w-4xl">
        <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2"><Cloud size={20} /> Upload Logo & Building Photo</h3>
        <p className="text-sm text-slate-600 mb-4">Select your official logo and building image — uploads to Cloudinary instantly.</p>
        <div className="flex flex-wrap gap-6 items-center">
          <label className="cursor-pointer text-center">
            <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadFile(e, "logoUrl", "branding")} />
            <div className="w-28 h-28 border-2 border-dashed border-blue-400 rounded-xl flex items-center justify-center bg-white overflow-hidden">
              {logo ? <Image src={logo} alt="Logo" width={100} height={100} className="object-contain" unoptimized /> : <Upload className="text-blue-500" />}
            </div>
            <p className="text-sm font-semibold mt-2 text-blue-700">Upload Logo</p>
          </label>
          <label className="cursor-pointer text-center">
            <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadFile(e, "heroImageUrl", "buildings")} />
            <div className="w-40 h-28 border-2 border-dashed border-blue-400 rounded-xl flex items-center justify-center bg-white overflow-hidden">
              {hero ? <Image src={hero} alt="Building" width={160} height={100} className="object-cover" unoptimized /> : <Upload className="text-blue-500" />}
            </div>
            <p className="text-sm font-semibold mt-2 text-blue-700">Upload Building Photo</p>
          </label>
          <Button type="button" onClick={syncCloudinary} disabled={syncing}>{syncing ? "..." : "Sync from public/"}</Button>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); save(); }} className="bg-white dark:bg-slate-900 p-6 rounded-xl border grid md:grid-cols-2 gap-4 max-w-4xl">
        {[
          { key: "siteName", label: "Site Name" }, { key: "tagline", label: "Tagline" }, { key: "phone", label: "Phone" },
          { key: "whatsapp", label: "WhatsApp" }, { key: "instagram", label: "Instagram" }, { key: "heroTitle", label: "Hero Title" },
        ].map(({ key, label }) => (
          <div key={key}><Label>{label}</Label><Input value={(settings[key] as string) || ""} onChange={(e) => setSettings({ ...settings, [key]: e.target.value })} /></div>
        ))}
        <div className="md:col-span-2"><Label>Hero Subtitle</Label><Textarea value={(settings.heroSubtitle as string) || ""} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} /></div>
        <div className="md:col-span-2 flex gap-3"><Button type="submit">Save Settings</Button>{saved && <span className="text-green-600 text-sm self-center">Saved!</span>}</div>
      </form>
    </div>
  );
}
