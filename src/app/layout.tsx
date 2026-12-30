import type { Metadata } from "next";
import { Inter, Fraunces, Lora } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fontInter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fontFraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const fontLora = Lora({
  variable: "--font-journal",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RUANG — Tempat tenang buat tarik napas, nulis, dan didengerin",
  description:
    "RUANG itu ruang refleksi yang santai buat nulis, baca cerita, dan ngerasa didengerin. Tempat tenang buat isi pikiranmu.",
  keywords: ["refleksi", "jurnal", "mindfulness", "menulis", "cerita", "kesehatan mental"],
  openGraph: {
    title: "RUANG — Tempat tenang buat tarik napas, nulis, dan didengerin",
    description:
      "Ruang refleksi yang santai buat nulis, baca cerita, dan ngerasa didengerin.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="id"
        className={`${fontInter.variable} ${fontFraunces.variable} ${fontLora.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col font-sans bg-[#FAF7F2] text-[#334155] transition-colors duration-300">
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
