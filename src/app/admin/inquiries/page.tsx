"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Inquiry = { id: string; name: string; phone: string; email: string; subject: string; message: string; createdAt: string };

export default function InquiriesAdmin() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [search, setSearch] = useState("");

  async function load() { setItems(await (await fetch("/api/inquiries")).json()); }
  useEffect(() => { load(); }, []);

  function exportCsv() {
    const csv = ["Name,Phone,Email,Subject,Message,Date", ...items.map((i) => `${i.name},${i.phone},${i.email},${i.subject},${i.message},${i.createdAt}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" }); const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = "inquiries.csv"; link.click();
  }

  const filtered = items.filter((i) => !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.phone.includes(search));

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6 justify-between">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-white">Inquiries</h2>
        <div className="flex gap-2"><Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-48" /><Button onClick={exportCsv}>Export</Button></div>
      </div>
      <div className="space-y-4">{filtered.map((i) => (
        <div key={i.id} className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-blue-900">
          <div className="flex justify-between"><h3 className="font-bold">{i.name}</h3><span className="text-xs text-slate-500">{new Date(i.createdAt).toLocaleString()}</span></div>
          <p className="text-sm text-blue-600 mt-1">{i.phone} {i.email && `• ${i.email}`}</p>
          {i.subject && <p className="text-sm font-medium mt-2">{i.subject}</p>}
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{i.message}</p>
        </div>
      ))}</div>
    </div>
  );
}
