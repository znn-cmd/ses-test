import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SES Mansion — современная жизнь в центре Алании, 300 м до моря",
  description:
    "SES Mansion — бутик-резиденция в центре Алании, 300 м от пляжа Клеопатры. 27 квартир в продаже, форматы 1+1 … 5+1 дуплексы, премиальная инфраструктура, беспроцентная рассрочка. RU / TR / EN.",
};

export default function LightVerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="v2">{children}</div>;
}
