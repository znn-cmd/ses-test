import type { ReactNode } from "react";

export function SectionHead({
  kicker,
  title,
  sub,
  center = false,
}: {
  kicker: string;
  title: ReactNode;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`reveal ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <span className="v2-kicker">{kicker}</span>
      <h2 className="v2-title">{title}</h2>
      {sub && <p className={`v2-sub ${center ? "mx-auto" : ""}`}>{sub}</p>}
    </div>
  );
}
