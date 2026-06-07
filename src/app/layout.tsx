import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { PublicShell } from "@/components/layout/public-shell";
import { JsonLd } from "@/components/seo/json-ld";

const inter = Inter({ subsets: ["latin"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Education Hub Chhattisgarh | Best Coaching Institute",
    template: "%s | Education Hub Chhattisgarh",
  },
  description:
    "Education Hub Chhattisgarh - Your Gateway to Academic Success. Best coaching classes in Bilaspur, Korba, Janjgir. Competitive exam coaching.",
  keywords: [
    "Education Hub Chhattisgarh",
    "Coaching Classes Bilaspur",
    "Coaching Classes Korba",
    "Coaching Classes Janjgir",
    "Best Coaching Institute Chhattisgarh",
    "Competitive Exam Coaching",
  ],
  openGraph: {
    siteName: "Education Hub Chhattisgarh",
    title: "Education Hub Chhattisgarh",
    description: "Your Gateway to Academic Success",
    type: "website",
    images: [{ url: "/logo.svg" }],
  },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  twitter: { card: "summary_large_image", title: "Education Hub Chhattisgarh", description: "Your Gateway to Academic Success" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <JsonLd />
          <PublicShell>{children}</PublicShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
