"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

type Course = { id: string; title: string; description: string; category: string; duration: string; imageUrl: string; isActive: boolean };

export default function CoursesAdmin() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [form, setForm] = useState({ title: "", description: "", category: "", duration: "", imageUrl: "" });

  async function load() { setCourses(await (await fetch("/api/courses")).json()); }
  useEffect(() => { load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/courses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ title: "", description: "", category: "", duration: "", imageUrl: "" });
    load();
  }

  async function del(id: string) {
    if (!confirm("Delete course?")) return;
    await fetch("/api/courses", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">Course Management</h2>
      <form onSubmit={add} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-blue-100 dark:border-blue-900 mb-8 grid md:grid-cols-2 gap-4">
        <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
        <div><Label>Category</Label><Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required /></div>
        <div><Label>Duration</Label><Input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></div>
        <div><Label>Image URL (Cloudinary)</Label><Input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} /></div>
        <div className="md:col-span-2"><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
        <Button type="submit">Add Course</Button>
      </form>
      <div className="space-y-3">{courses.map((c) => (
        <div key={c.id} className="flex justify-between items-center p-4 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-blue-900">
          <div><div className="font-bold">{c.title}</div><div className="text-sm text-slate-500">{c.category} • {c.duration}</div></div>
          <Button size="sm" variant="ghost" onClick={() => del(c.id)}>Delete</Button>
        </div>
      ))}</div>
    </div>
  );
}
