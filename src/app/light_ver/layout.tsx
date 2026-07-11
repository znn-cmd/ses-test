import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SES Mansion — современная жизнь в центре Алании, 300 м до моря",
  description:
    "SES Mansion — бутик-резиденция в центре Алании, 300 м от пляжа Клеопатры. Всего 15 квартир, форматы 1+1 … 5+1 дуплексы, премиальная инфраструктура, беспроцентная рассрочка. RU / TR / EN.",
};

export default function LightVerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${montserrat.variable} ${inter.variable} v2`}>{children}</div>;
}
