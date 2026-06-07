import { getHomeData } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/input";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { AdminLoginForm } from "@/components/forms/admin-login-form";
import { phoneLink, whatsappLink, instagramLink } from "@/lib/utils";
import { GraduationCap, Users, Trophy, BookOpen, MapPin, Instagram, Phone, MessageCircle, Shield } from "lucide-react";

export default async function HomePage() {
  const { settings, courses, branches, gallery, announcements, testimonials } = await getHomeData();
  const heroImages = settings.buildingImages?.length ? settings.buildingImages : [settings.heroImageUrl || "/building-1.svg"];
  const heroImg = heroImages[0] || "/building-1.svg";

  return (
    <>
      <section className="relative min-h-[85vh] flex items-center gradient-brand overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src={heroImg} alt="Education Hub Building" fill className="object-cover" priority unoptimized={heroImg.startsWith("http")} />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">{settings.heroTitle || "Education Hub Chhattisgarh"}</h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-8">{settings.tagline}</p>
            <p className="text-slate-300 mb-8 text-lg">{settings.heroSubtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/apply"><Button size="lg">Apply Now</Button></Link>
              <a href={phoneLink()}><Button size="lg" variant="call"><Phone size={18} /> Call Now</Button></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Button size="lg" variant="whatsapp"><MessageCircle size={18} /> WhatsApp</Button></a>
              <a href="#inquiry"><Button size="lg" variant="outline">Inquiry</Button></a>
              <a href="#admin-portal"><Button size="lg" variant="ghost"><Shield size={18} /> Admin Portal</Button></a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 text-white py-4 text-center font-semibold">
        Admissions Open! Enroll now — <Link href="/apply" className="underline hover:text-blue-100">Apply Today</Link>
      </section>

      <section className="py-16 container mx-auto px-4">
        <h2 className="section-title text-center">Why Choose Us</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: GraduationCap, title: "Expert Faculty", desc: "Experienced teachers dedicated to student success" },
            { icon: BookOpen, title: "Quality Courses", desc: "Comprehensive curriculum for all competitive exams" },
            { icon: Trophy, title: "Proven Results", desc: "Track record of top rankers and achievers" },
            { icon: Users, title: "Personal Attention", desc: "Small batches with individual mentoring" },
          ].map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="text-center p-6 hover:shadow-lg hover:border-blue-600/50 transition-all">
              <Icon className="mx-auto text-blue-500 mb-4" size={40} />
              <h3 className="font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-400">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16 section-alt">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center">Our Courses</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.length ? courses.map((c) => (
              <Card key={c.id} className="overflow-hidden hover:shadow-xl hover:border-blue-600/40 transition-shadow">
                {c.imageUrl && <div className="relative h-48"><Image src={c.imageUrl} alt={c.title} fill className="object-cover" unoptimized /></div>}
                <CardContent className="p-5">
                  <span className="text-xs bg-blue-600/20 text-blue-300 px-2 py-1 rounded">{c.category}</span>
                  <h3 className="font-bold text-lg mt-2 text-white">{c.title}</h3>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-2">{c.description}</p>
                </CardContent>
              </Card>
            )) : <p className="col-span-3 text-center text-slate-500">Courses will appear here once added by admin.</p>}
          </div>
          <div className="text-center mt-8"><Link href="/courses"><Button>View All Courses</Button></Link></div>
        </div>
      </section>

      {announcements.length > 0 && (
        <section className="py-16 container mx-auto px-4">
          <h2 className="section-title text-center">Latest Announcements</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {announcements.map((a) => (
              <Card key={a.id} className="p-5 border-l-4 border-l-blue-600"><h3 className="font-bold text-white">{a.title}</h3><p className="text-sm mt-2 text-slate-400">{a.content}</p></Card>
            ))}
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-16 section-alt">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-center">Student Success Stories</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <Card key={t.id} className="p-6"><p className="text-slate-300 italic">&ldquo;{t.content}&rdquo;</p><p className="font-bold mt-4 text-blue-400">{t.name}</p>{t.role && <p className="text-sm text-slate-500">{t.role}</p>}</Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 container mx-auto px-4">
        <h2 className="section-title text-center">Gallery Preview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.length ? gallery.map((g) => (
            <div key={g.id} className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800"><Image src={g.url} alt={g.title || "Gallery"} fill className="object-cover hover:scale-105 transition-transform" unoptimized /></div>
          )) : (
            <div className="relative col-span-2 md:col-span-4 aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800"><Image src="/building-1.svg" alt="Education Hub Building" fill className="object-cover" /></div>
          )}
        </div>
        <div className="text-center mt-8"><Link href="/gallery"><Button>View Gallery</Button></Link></div>
      </section>

      <section className="py-16 section-alt">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center">Our Branches</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {branches.map((b) => (
              <Card key={b.id} className="p-6">
                <div className="flex items-start gap-3"><MapPin className="text-blue-500 shrink-0 mt-1" /><div>
                  <h3 className="font-bold text-white">{b.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{b.address}, {b.city}</p>
                  {b.mapLink && <a href={b.mapLink} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm font-medium mt-2 inline-block hover:underline">Get Directions →</a>}
                </div></div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8"><Link href="/locate-us"><Button>Locate All Branches</Button></Link></div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4 text-center">
        <h2 className="section-title">Follow Us</h2>
        <a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 border border-blue-500/30">
          <Instagram size={24} /> @education_hub_korba_bsp_janjgi
        </a>
      </section>

      <section id="admin-portal" className="py-16 section-alt scroll-mt-24">
        <div className="container mx-auto px-4 max-w-md">
          <div className="text-center mb-6">
            <Shield className="mx-auto text-blue-500 mb-3" size={40} />
            <h2 className="section-title">Admin Portal</h2>
            <p className="text-slate-400">Sign in to manage courses, applications, and site content.</p>
          </div>
          <Card className="p-6 border-blue-600/30">
            <AdminLoginForm />
          </Card>
        </div>
      </section>

      <section id="inquiry" className="py-16 container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title text-center">Send Inquiry</h2>
          <Card className="p-6"><InquiryForm /></Card>
        </div>
      </section>
    </>
  );
}
