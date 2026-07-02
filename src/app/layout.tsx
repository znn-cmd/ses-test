import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ses-mansion.vercel.app"),
  title: "SES Mansion — Modern Living in the Heart of Alanya | 300 m from Cleopatra Beach",
  description:
    "SES Mansion — exclusive boutique residence in central Alanya, just 300 m from Cleopatra Beach. Only 15 apartments, 1+1 to 5+1 duplexes, premium amenities, interest-free installments. RU / TR / EN.",
  keywords: [
    "SES Mansion",
    "Alanya real estate",
    "Kleopatra",
    "недвижимость Алания",
    "Alanya konut",
    "apartments for sale Alanya",
  ],
  openGraph: {
    title: "SES Mansion — Modern Living in the Heart of Alanya",
    description:
      "Boutique residence 300 m from Cleopatra Beach. Only 15 apartments. Premium amenities, interest-free installments.",
    type: "website",
    images: ["/images/exterior/ext-2.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
