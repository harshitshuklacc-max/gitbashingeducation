"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

type Branch = { id: string; name: string; address: string; city: string; phone: string; mapEmbedUrl: string; mapLink: string };

export default function BranchesAdmin() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState({ name: "", address: "", city: "Bilaspur", phone: "9098888246", mapEmbedUrl: "", mapLink: "" });

  async function load() { setBranches(await (await fetch("/api/branches")).json()); }
  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/branches", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ name: "", address: "", city: "Bilaspur", phone: "9098888246", mapEmbedUrl: "", mapLink: "" });
    load();
  }

  async function del(id: string) {
    if (!confirm("Delete branch?")) return;
    await fetch("/api/branches", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">Branch Management</h2>
      <form onSubmit={add} className="bg-white dark:bg-slate-900 p-6 rounded-xl border mb-8 grid md:grid-cols-2 gap-4">
        <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
        <div><Label>City</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
        <div className="md:col-span-2"><Label>Address</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></div>
        <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
        <div><Label>Map Link</Label><Input value={form.mapLink} onChange={(e) => setForm({ ...form, mapLink: e.target.value })} /></div>
        <div className="md:col-span-2"><Label>Map Embed URL</Label><Input value={form.mapEmbedUrl} onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })} /></div>
        <Button type="submit">Add Branch</Button>
      </form>
      <div className="space-y-3">{branches.map((b) => (
        <div key={b.id} className="flex justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border">
          <div><div className="font-bold">{b.name}</div><div className="text-sm text-slate-500">{b.address}, {b.city}</div></div>
          <Button size="sm" variant="ghost" onClick={() => del(b.id)}>Delete</Button>
        </div>
      ))}</div>
    </div>
  );
}
