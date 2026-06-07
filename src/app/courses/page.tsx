import { getCourses } from "@/lib/data";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/input";

export const metadata = { title: "Courses" };

export default async function CoursesPage() {
  const courses = await getCourses();
  const categories = [...new Set(courses.map((c) => c.category))];

  return (
    <div>
      <section className="gradient-brand py-16 text-center text-white"><h1 className="text-4xl font-bold">Our Courses</h1></section>
      <section className="py-16 container mx-auto px-4">
        {categories.length ? categories.map((cat) => (
          <div key={cat} className="mb-12">
            <h2 className="text-2xl font-bold text-blue-800 dark:text-blue-300 mb-6 border-b-2 border-blue-200 pb-2">{cat}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {courses.filter((c) => c.category === cat).map((c) => (
                <Card key={c.id} className="overflow-hidden">
                  <div className="relative h-48 bg-blue-100">{c.imageUrl ? <Image src={c.imageUrl} alt={c.title} fill className="object-cover" unoptimized /> : <div className="flex items-center justify-center h-full text-4xl">📚</div>}</div>
                  <CardContent className="p-5"><h3 className="font-bold text-lg">{c.title}</h3><p className="text-sm mt-2">{c.description}</p></CardContent>
                </Card>
              ))}
            </div>
          </div>
        )) : <p className="text-center text-slate-500 py-12">Courses coming soon. Call 9098888246.</p>}
      </section>
    </div>
  );
}
