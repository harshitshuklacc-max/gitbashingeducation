"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label, Textarea } from "@/components/ui/input";
import { Copy, Sparkles } from "lucide-react";

type AiItem = { id: string; prompt: string; content: string; type: string; createdAt: string };

export default function AiGeneratorAdmin() {
  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState("Instagram Ad");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<AiItem[]>([]);

  async function loadHistory() { setHistory(await (await fetch("/api/ai")).json()); }
  useEffect(() => { loadHistory(); }, []);

  async function generate() {
    setLoading(true);
    const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, type }) });
    const data = await res.json();
    setResult(data.content || "");
    setLoading(false);
    loadHistory();
  }

  function copy() { navigator.clipboard.writeText(result); }

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-2 flex items-center gap-2"><Sparkles className="text-blue-600" /> AI Promotion Generator</h2>
      <p className="text-slate-500 mb-6">Generate promotional content based on your exact prompt.</p>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border space-y-4">
          <div><Label>Type</Label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="w-full h-11 rounded-lg border border-blue-200 px-3 dark:border-blue-800 dark:bg-slate-900">
              {["Admission Campaign", "Instagram Ad", "Facebook Ad", "WhatsApp Promotion", "Google Ad", "Banner Text", "Marketing Headline", "Event Promotion"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div><Label>Your Prompt *</Label><Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={6} placeholder="Describe exactly what promotional content you need..." /></div>
          <Button onClick={generate} disabled={loading || !prompt}>{loading ? "Generating..." : "Generate"}</Button>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border">
          <div className="flex justify-between mb-3"><Label>Generated Content</Label>{result && <Button size="sm" variant="ghost" onClick={copy}><Copy size={14} /> Copy</Button>}</div>
          <div className="whitespace-pre-wrap text-sm bg-blue-50 dark:bg-slate-800 p-4 rounded-lg min-h-[200px]">{result || "Generated content will appear here..."}</div>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="font-bold text-lg mb-4">History</h3>
        <div className="space-y-3">{history.map((h) => (
          <div key={h.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border text-sm">
            <div className="flex justify-between text-xs text-slate-500 mb-2"><span>{h.type}</span><span>{new Date(h.createdAt).toLocaleString()}</span></div>
            <p className="font-medium text-blue-700 mb-1">{h.prompt.slice(0, 100)}...</p>
            <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap line-clamp-3">{h.content}</p>
          </div>
        ))}</div>
      </div>
    </div>
  );
}
