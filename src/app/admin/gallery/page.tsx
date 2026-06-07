"use client";
import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Upload } from "lucide-react";

type Item = { id: string; title: string; type: string; url: string };

export default function GalleryAdmin() {
  const [items, setItems] = useState<Item[]>([]);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => { setItems(await (await fetch("/api/gallery")).json()); }, []);
  useEffect(() => { load(); }, [load]);

  async function uploadFiles(files: FileList, type: string) {
    setUploading(true);
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("title", file.name);
      fd.append("type", type);
      await fetch("/api/gallery", { method: "POST", body: fd });
    }
    setUploading(false);
    load();
  }

  async function del(id: string) {
    if (!confirm("Delete?")) return;
    await fetch("/api/gallery", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">Gallery Management</h2>
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {["image", "video"].map((type) => (
          <div key={type}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) uploadFiles(e.dataTransfer.files, type); }}
            className={`border-2 border-dashed rounded-xl p-8 text-center ${dragging ? "border-blue-500 bg-blue-50" : "border-blue-200"}`}>
            <Upload className="mx-auto text-blue-500 mb-3" size={32} />
            <p className="font-semibold capitalize mb-2">Upload {type}s</p>
            <p className="text-sm text-slate-500 mb-4">Drag & drop or click to upload</p>
            <label className="cursor-pointer inline-block">
              <input type="file" multiple accept={type === "video" ? "video/*" : "image/*"} className="hidden" onChange={(e) => e.target.files && uploadFiles(e.target.files, type)} />
              <span className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700">{uploading ? "Uploading..." : `Choose ${type}s`}</span>
            </label>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((item) => (
          <div key={item.id} className="relative group rounded-xl overflow-hidden border border-blue-100">
            {item.type === "video" ? <video src={item.url} className="w-full aspect-square object-cover" /> : <Image src={item.url} alt={item.title} width={300} height={300} className="w-full aspect-square object-cover" />}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Button size="sm" variant="ghost" className="text-white" onClick={() => del(item.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
