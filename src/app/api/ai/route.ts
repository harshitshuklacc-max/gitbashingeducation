import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json(await prisma.aiContent.findMany({ orderBy: { createdAt: "desc" } }));
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const { prompt, type } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt required" }, { status: 400 });

    let content = "";
    if (process.env.OPENAI_API_KEY) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a marketing copywriter for Education Hub Chhattisgarh coaching institute. Follow the user's prompt exactly. Do not add unrelated information." },
            { role: "user", content: prompt },
          ],
        }),
      });
      const data = await res.json();
      content = data.choices?.[0]?.message?.content || "";
    } else {
      content = `🎓 Education Hub Chhattisgarh\nYour Gateway to Academic Success\n\n${prompt}\n\n📞 9098888246 | 📸 @education_hub_korba_bsp_janjgi`;
    }

    const saved = await prisma.aiContent.create({ data: { prompt, content, type } });
    return NextResponse.json(saved);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Error" }, { status: 400 });
  }
}
