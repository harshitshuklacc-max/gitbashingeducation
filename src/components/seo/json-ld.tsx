export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Education Hub Chhattisgarh",
    description: "Your Gateway to Academic Success",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://educationhubchhattisgarh.vercel.app",
    telephone: "+919098888246",
    address: { "@type": "PostalAddress", addressRegion: "Chhattisgarh", addressCountry: "IN" },
    sameAs: ["https://instagram.com/education_hub_korba_bsp_janjgi"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
