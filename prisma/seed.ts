import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("EdUHubcg5138", 12);
  await prisma.admin.upsert({
    where: { username: "eduhubcg40" },
    update: { passwordHash },
    create: { username: "eduhubcg40", passwordHash },
  });

  await prisma.websiteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "Education Hub Chhattisgarh",
      tagline: "Your Gateway to Academic Success",
      phone: "9098888246",
      whatsapp: "9098888246",
      instagram: "education_hub_korba_bsp_janjgi",
      heroTitle: "Education Hub Chhattisgarh",
      heroSubtitle: "Best coaching institute for competitive exams & academic excellence across Chhattisgarh.",
    },
  });

  const branches = [
    { name: "Education Hub Chhattisgarh – Mangla Chowk Branch", address: "Above Bank of India, Mangla Chowk", city: "Bilaspur", sortOrder: 1, mapLink: "https://maps.google.com/?q=Mangla+Chowk+Bilaspur", mapEmbedUrl: "https://maps.google.com/maps?q=Mangla+Chowk+Bilaspur&output=embed" },
    { name: "Education Hub Chhattisgarh – Sarkanda Branch", address: "Vasudev Complex, Sarkanda", city: "Bilaspur", sortOrder: 2, mapLink: "https://maps.google.com/?q=Sarkanda+Bilaspur", mapEmbedUrl: "https://maps.google.com/maps?q=Sarkanda+Bilaspur&output=embed" },
    { name: "Education Hub Chhattisgarh – Janjgir Branch", address: "DD Plaza", city: "Janjgir", sortOrder: 3, mapLink: "https://maps.google.com/?q=DD+Plaza+Janjgir", mapEmbedUrl: "https://maps.google.com/maps?q=DD+Plaza+Janjgir&output=embed" },
    { name: "Education Hub Chhattisgarh – Korba Branch", address: "RP Nagar", city: "Korba", sortOrder: 4, mapLink: "https://maps.google.com/?q=RP+Nagar+Korba", mapEmbedUrl: "https://maps.google.com/maps?q=RP+Nagar+Korba&output=embed" },
  ];

  for (const b of branches) {
    const existing = await prisma.branch.findFirst({ where: { name: b.name } });
    if (!existing) await prisma.branch.create({ data: { ...b, phone: "9098888246" } });
  }

  const courses = [
    { title: "JEE/NEET Foundation", category: "Competitive Exams", description: "Comprehensive preparation for JEE and NEET with expert faculty.", duration: "1-2 Years" },
    { title: "Board Exam Coaching (10th & 12th)", category: "School Level", description: "Complete syllabus coverage for CBSE and State Board exams.", duration: "1 Year" },
    { title: "Competitive Exam Preparation", category: "Competitive Exams", description: "SSC, Banking, Railway and other government exam coaching.", duration: "6-12 Months" },
    { title: "Spoken English & Personality Development", category: "Skill Development", description: "Build confidence with spoken English and interview skills.", duration: "3 Months" },
  ];

  for (const c of courses) {
    const slug = c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    await prisma.course.upsert({ where: { slug }, update: {}, create: { ...c, slug } });
  }

  const announcements = [
    { title: "Admissions Open 2025-26", content: "Enroll now for the new academic session. Limited seats available!" },
    { title: "New Batch Starting Soon", content: "Register today for JEE/NEET and Board exam batches." },
  ];
  for (const a of announcements) {
    const exists = await prisma.announcement.findFirst({ where: { title: a.title } });
    if (!exists) await prisma.announcement.create({ data: a });
  }

  const testimonials = [
    { name: "Rahul Sharma", role: "JEE Aspirant", content: "Education Hub helped me achieve my dream rank. Excellent faculty!", sortOrder: 1 },
    { name: "Priya Patel", role: "NEET Student", content: "Best coaching in Bilaspur. Personal attention to every student.", sortOrder: 2 },
    { name: "Amit Verma", role: "Board Topper", content: "Scored 95% in 12th boards thanks to Education Hub Chhattisgarh.", sortOrder: 3 },
  ];
  for (const t of testimonials) {
    const exists = await prisma.testimonial.findFirst({ where: { name: t.name } });
    if (!exists) await prisma.testimonial.create({ data: t });
  }

  console.log("Seed completed!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
