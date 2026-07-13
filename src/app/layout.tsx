import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

// Didot is a system/licensed font; Playfair Display is loaded as the
// cross-platform (incl. Cyrillic) fallback that preserves the Didone look.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ses-mansion.vercel.app"),
  title: "SES Mansion — Modern Living in the Heart of Alanya | 300 m from Cleopatra Beach",
  description:
    "SES Mansion — exclusive boutique residence in central Alanya, just 300 m from Cleopatra Beach. 27 apartments for sale, 1+1 to 5+1 duplexes, premium amenities, interest-free installments. RU / TR / EN.",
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
      "Boutique residence 300 m from Cleopatra Beach. 27 apartments for sale. Premium amenities, interest-free installments.",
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
      className={`${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
