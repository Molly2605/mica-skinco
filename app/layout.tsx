import type { Metadata, Viewport } from "next";
import { Great_Vibes, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const signature = Great_Vibes({ subsets: ["latin"], variable: "--font-signature", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://micaelaskinco.com"),
  title: { default: "Micaela | Cosmetóloga profesional", template: "%s | Micaela Skinco" },
  description: "Cosmetología profesional y skincare personalizado. Atención estética facial con una mirada delicada, segura y personalizada.",
  keywords: ["cosmetóloga", "cosmetología", "skincare", "limpieza facial", "peeling", "dermaplaning", "Buenos Aires", "Micaela Skinco"],
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "es_AR", url: "/", siteName: "Micaela Skinco", title: "Micaela | Cosmetóloga profesional", description: "Tu piel merece un cuidado profesional y personalizado." },
  twitter: { card: "summary_large_image", title: "Micaela | Cosmetóloga profesional", description: "Skincare personalizado para tu piel." },
};

export const viewport: Viewport = { themeColor: "#F7D8E1", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${manrope.variable} ${signature.variable}`}><body>{children}</body></html>;
}
