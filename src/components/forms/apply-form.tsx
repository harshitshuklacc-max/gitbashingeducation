"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

export function ApplyForm({ courses = [], branches = [] }: { courses?: { id: string; title: string }[]; branches?: { id: string; name: string }[] }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
    setLoading(false);
    if (res.ok) { setSuccess(true); (e.target as HTMLFormElement).reset(); }
    else { const d = await res.json(); setError(d.error || "Failed to submit"); }
  }

  if (success) return <div className="text-center py-12"><div className="text-5xl mb-4">✅</div><h3 className="text-2xl font-bold text-blue-700">Application Submitted!</h3><p className="mt-2 text-slate-600">We will contact you shortly.</p></div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div><Label>Student Name *</Label><Input name="studentName" required /></div>
        <div><Label>Parent Name *</Label><Input name="parentName" required /></div>
        <div><Label>Mobile Number *</Label><Input name="mobile" type="tel" required /></div>
        <div><Label>WhatsApp Number</Label><Input name="whatsapp" type="tel" /></div>
        <div><Label>Email</Label><Input name="email" type="email" /></div>
        <div><Label>Class / Academic Level</Label><Input name="classLevel" /></div>
        <div><Label>Branch *</Label>
          <select name="branchId" required className="flex h-11 w-full rounded-lg border border-blue-200 px-3 dark:border-blue-800 dark:bg-slate-900">
            <option value="">Select Branch</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
        <div><Label>Course *</Label>
          <select name="courseId" required className="flex h-11 w-full rounded-lg border border-blue-200 px-3 dark:border-blue-800 dark:bg-slate-900">
            <option value="">Select Course</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
      </div>
      <div><Label>Address</Label><Textarea name="address" /></div>
      <div><Label>Message</Label><Textarea name="message" /></div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full" size="lg">{loading ? "Submitting..." : "Submit Application"}</Button>
    </form>
  );
}
