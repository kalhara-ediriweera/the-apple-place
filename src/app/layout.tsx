import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { InventoryProvider } from "@/components/InventoryProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Apple Place | Your Trusted iPhone Destination — Sri Lanka",
  description:
    "Sri Lanka's luxury destination for Brand New & Certified Pre-Owned iPhones. Verified Battery Health, Exchange Ok, KOKO 3-Installment & Credit Card Payments. Call or WhatsApp 070 316 7070.",
  keywords: [
    "iPhone Sri Lanka",
    "The Apple Place",
    "Used iPhone Tangalle",
    "iPhone Tangalle",
    "Brand New iPhone Sri Lanka",
    "KOKO iPhone Sri Lanka",
    "iPhone Exchange Sri Lanka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0B0B0F] dark:bg-[#0B0B0F] dark:text-white selection:bg-[#D91E2A]/20 selection:text-[#D91E2A]">
        <ThemeProvider>
          <InventoryProvider>{children}</InventoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
