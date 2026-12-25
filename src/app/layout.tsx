import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SnowfallBackground } from "@/components/layout/SnowfallBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RoomLifter | Hotel Management Software Platform",
  description:
    "Manage hotel operations, streamline guest services, simplify daily workflows, and gain better control of your property with RoomLifter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-[#45495E] antialiased dark:bg-[#081A38] dark:text-[#E0E3E7]`}>
        <SnowfallBackground />
        {children}
      </body>
    </html>
  );
}
