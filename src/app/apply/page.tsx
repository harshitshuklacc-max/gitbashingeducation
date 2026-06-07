import { getApplyData } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ApplyForm } from "@/components/forms/apply-form";
import { Card } from "@/components/ui/input";
import { getLogoUrl } from "@/lib/cloudinary-assets";

export const metadata = { title: "Apply Now" };

export default async function ApplyPage() {
  const { courses, branches } = await getApplyData();

  return (
    <div className="py-16 container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-8">
        <Image src={getLogoUrl()} alt="Logo" width={80} height={80} className="mx-auto rounded-full bg-blue-50 p-2 mb-4" unoptimized />
        <h1 className="text-4xl font-bold text-blue-900 dark:text-white">Apply Now</h1>
        <p className="text-blue-600 mt-2">Start your journey with Education Hub Chhattisgarh</p>
      </div>
      <Card className="p-8"><ApplyForm courses={courses} branches={branches} /></Card>
      <p className="text-center mt-6 text-sm text-slate-500">Need help? <Link href="/contact" className="text-blue-600">Contact us</Link> or call 9098888246</p>
    </div>
  );
}
