import prisma from "@/lib/db";
import { Card, CardContent, CardTitle } from "@/components/ui/input";
import { GraduationCap, Image, Video, MessageSquare, FileText, MapPin } from "lucide-react";

async function getStats() {
  try {
    const [courses, images, videos, inquiries, applications, branches, recentApps, recentInq] = await Promise.all([
      prisma.course.count(),
      prisma.galleryItem.count({ where: { type: "image" } }),
      prisma.galleryItem.count({ where: { type: "video" } }),
      prisma.inquiry.count(),
      prisma.application.count(),
      prisma.branch.count(),
      prisma.application.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
      prisma.inquiry.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
    ]);
    return { courses, images, videos, inquiries, applications, branches, recentApps, recentInq };
  } catch {
    return { courses: 0, images: 0, videos: 0, inquiries: 0, applications: 0, branches: 4, recentApps: [], recentInq: [] };
  }
}

export default async function AdminDashboard() {
  const { courses, images, videos, inquiries, applications, branches, recentApps, recentInq } = await getStats();
  const stats = [
    { label: "Courses", value: courses, icon: GraduationCap, color: "text-blue-600" },
    { label: "Gallery Images", value: images, icon: Image, color: "text-blue-600" },
    { label: "Gallery Videos", value: videos, icon: Video, color: "text-purple-600" },
    { label: "Inquiries", value: inquiries, icon: MessageSquare, color: "text-green-600" },
    { label: "Applications", value: applications, icon: FileText, color: "text-orange-600" },
    { label: "Branches", value: branches, icon: MapPin, color: "text-red-600" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}><CardContent className="p-5 flex items-center gap-4"><Icon className={color} size={32} /><div><div className="text-2xl font-bold">{value}</div><div className="text-sm text-slate-500">{label}</div></div></CardContent></Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card><CardContent className="p-5"><CardTitle>Recent Applications</CardTitle><div className="mt-4 space-y-2">{recentApps.map((a) => (
          <div key={a.id} className="flex justify-between text-sm border-b pb-2"><span>{a.studentName}</span><span className="text-slate-500">{new Date(a.createdAt).toLocaleDateString()}</span></div>
        ))}{!recentApps.length && <p className="text-slate-500 text-sm">No applications yet</p>}</div></CardContent></Card>
        <Card><CardContent className="p-5"><CardTitle>Recent Inquiries</CardTitle><div className="mt-4 space-y-2">{recentInq.map((i) => (
          <div key={i.id} className="flex justify-between text-sm border-b pb-2"><span>{i.name}</span><span className="text-slate-500">{new Date(i.createdAt).toLocaleDateString()}</span></div>
        ))}{!recentInq.length && <p className="text-slate-500 text-sm">No inquiries yet</p>}</div></CardContent></Card>
      </div>
    </div>
  );
}
