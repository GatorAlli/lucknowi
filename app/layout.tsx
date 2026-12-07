import type { Metadata, Viewport } from "next";
import {
  Anton,
  Cormorant_Garamond,
  DM_Sans,
  Montserrat,
  Oooh_Baby,
} from "next/font/google";
import "./globals.css";

const bodyFont = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const headingFont = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});
const scriptFont = Oooh_Baby({
  variable: "--font-oooh-baby",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});
const promoFont = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  preload: false,
});
const announcementFont = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Lucknowi | Taste of Tradition, Khilji Road, Dhaka",
  description:
    "Indian and Pakistani restaurant on Khilji Road, Dhaka. Nihari, galouti, kebabs and dum biryani. Open every day from 4 PM, breakfast Thursday to Saturday.",
  openGraph: {
    title: "Lucknowi | Taste of Tradition",
    description: "Indian and Pakistani cooking on Khilji Road, Dhaka.",
    images: ["/images/hero-dining-room.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#11110f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} ${scriptFont.variable} ${promoFont.variable} ${announcementFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
