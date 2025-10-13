import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ณัฐ วีระวรรณ์ | Full-stack Developer & IoT Engineer",
  description: "Full-stack Developer และวิศวกร IoT ที่มุ่งเน้นการแก้ไขปัญหาสิ่งแวดล้อมที่สำคัญในระดับภูมิภาค",
  keywords: ["IoT", "Full-stack Developer", "DustBoy", "FloodBoy", "Environmental Tech", "Chiang Mai University"],
  authors: [{ name: "ณัฐ วีระวรรณ์ (Nat Weerawan)" }],
  openGraph: {
    title: "ณัฐ วีระวรรณ์ | Full-stack Developer & IoT Engineer",
    description: "Full-stack Developer และวิศวกร IoT ที่มุ่งเน้นการแก้ไขปัญหาสิ่งแวดล้อม",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className="antialiased bg-white text-black">
        {children}
      </body>
    </html>
  );
}
