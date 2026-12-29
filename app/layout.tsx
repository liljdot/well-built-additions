import type { Metadata } from "next";
import { Outfit, Iosevka_Charon } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { QueryClient } from "@tanstack/react-query";
import QueryClientProviderWrapper from "@/components/providers/QueryClientProviderWrapper";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const iosevka_charon = Iosevka_Charon({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-iosevka_charon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wellbuilt Additions",
  description: "DESIGN · CONSTRUCTION · ARCHITECTURAL SOLUTIONS & FINISHING",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${iosevka_charon.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral">
        <QueryClientProviderWrapper>
          <Header />
          {children}
          <Footer />
        </QueryClientProviderWrapper>
      </body>
    </html>
  );
}
