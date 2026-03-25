import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Inter_Tight } from "next/font/google";



export const metadata: Metadata = {
  title: 'Hakim Al Mashakeek - The Art of the Skewer | Flawless Grilled Skewers',
  description: 'Experience Hakim Al Mashakeek, famous for flawless and artistic grilled skewers. Authentic Middle Eastern flavors, beautiful ambiance, and excellent take-out service in [Your City/Region].',
  keywords: ["Hakim Al Mashakeek, grilled skewers, mashakeek, Middle Eastern food, Arabic grill, restaurant, take out, delicious food, authentic, best kebabs, [Your City/Region] restaurant"],
  openGraph: {
    "title": "Hakim Al Mashakeek - The Art of the Skewer",
    "description": "Experience Hakim Al Mashakeek, famous for flawless and artistic grilled skewers. Authentic Middle Eastern flavors, beautiful ambiance, and excellent take-out service in [Your City/Region].",
    "url": "https://www.hakimalmashakeek.com",
    "siteName": "Hakim Al Mashakeek",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/mixed-fried-meat-with-eggplant-rolls_140725-4404.jpg",
        "alt": "Artfully arranged grilled skewers from Hakim Al Mashakeek"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Hakim Al Mashakeek - The Art of the Skewer",
    "description": "Experience Hakim Al Mashakeek, famous for flawless and artistic grilled skewers. Authentic Middle Eastern flavors, beautiful ambiance, and excellent take-out service in [Your City/Region].",
    "images": [
      "http://img.b2bpic.net/free-photo/mixed-fried-meat-with-eggplant-rolls_140725-4404.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${interTight.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
