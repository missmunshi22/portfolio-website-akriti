import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export const metadata: Metadata = {
  title: "Akriti Munshi – Product Manager Portfolio",
  description:
    "Product-focused professional with a technical background at IBM. Experienced in AI product management, user journey mapping, and data-driven product strategy.",
  keywords: [
    "Akriti Munshi",
    "Product Manager",
    "IBM",
    "AI Product Management",
    "Portfolio",
    "Bengaluru",
  ],
  authors: [{ name: "Akriti Munshi" }],
  openGraph: {
    title: "Akriti Munshi – Product Manager Portfolio",
    description:
      "Product-focused professional with a technical background as an Application Developer at IBM.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <ScrollProgressBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
