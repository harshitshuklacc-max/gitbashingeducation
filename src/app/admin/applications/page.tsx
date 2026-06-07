"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type App = { id: string; studentName: string; mobile: string; courseName: string; branchName: string; status: string; createdAt: string };

export default function ApplicationsAdmin() {
  const [apps, setApps] = useState<App[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  async function load() { const res = await fetch("/api/applications"); setApps(await res.json()); }
  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/applications/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    load();
  }

  async function del(id: string) { if (confirm("Delete?")) { await fetch(`/api/applications/${id}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); load(); } }

  function exportCsv() {
    const filtered = apps.filter((a) => (filter === "all" || a.status === filter) && (a.studentName.includes(search) || a.mobile.includes(search)));
    const csv = ["Name,Mobile,Course,Branch,Status,Date", ...filtered.map((a) => `${a.studentName},${a.mobile},${a.courseName},${a.branchName},${a.status},${a.createdAt}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = "applications.csv"; link.click();
  }

  const filtered = apps.filter((a) => (filter === "all" || a.status === filter) && (!search || a.studentName.toLowerCase().includes(search.toLowerCase()) || a.mobile.includes(search)));

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6 justify-between">
        <h2 className="text-2xl font-bold text-blue-900 dark:text-white">Applications</h2>
        <div className="flex gap-2"><Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-48" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-11 rounded-lg border border-blue-200 px-3 dark:border-blue-800 dark:bg-slate-900">
            {["all", "New", "Contacted", "Pending", "Admitted", "Rejected"].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <Button onClick={exportCsv}>Export</Button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-blue-100 dark:border-blue-900">
        <table className="w-full text-sm">
          <thead className="bg-blue-50 dark:bg-slate-900"><tr>{["Student", "Mobile", "Course", "Branch", "Date", "Status", "Actions"].map((h) => <th key={h} className="p-3 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((a) => (
            <tr key={a.id} className="border-t border-blue-50 dark:border-slate-800">
              <td className="p-3 font-medium">{a.studentName}</td><td className="p-3">{a.mobile}</td><td className="p-3">{a.courseName}</td><td className="p-3">{a.branchName}</td>
              <td className="p-3">{new Date(a.createdAt).toLocaleString()}</td>
              <td className="p-3"><select value={a.status} onChange={(e) => updateStatus(a.id, e.target.value)} className="rounded border px-2 py-1 text-xs">{["New","Contacted","Pending","Admitted","Rejected"].map((s) => <option key={s}>{s}</option>)}</select></td>
              <td className="p-3"><Button size="sm" variant="ghost" onClick={() => del(a.id)}>Delete</Button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
