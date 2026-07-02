import type { SVGProps } from "react";

/** SES Construction chevron mark, recreated to match the brand slides. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        <path d="M24 4 40 15v4L24 8 8 19v-4L24 4Z" fill="currentColor" opacity="0.55" />
        <path d="M24 13 40 24v4L24 17 8 28v-4L24 13Z" fill="currentColor" opacity="0.8" />
        <path d="M24 22 40 33v4L24 26 8 37v-4L24 22Z" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-extrabold tracking-[0.14em] text-cream">
          SES
        </span>
        <span className="font-heading text-[0.5rem] font-semibold tracking-[0.42em] text-gold">
          CONSTRUCTION
        </span>
      </span>
    </span>
  );
}

type IconProps = SVGProps<SVGSVGElement> & { name: string };

const paths: Record<string, React.ReactNode> = {
  pool: (
    <>
      <path d="M2 15c2 0 2 1.5 4 1.5S10 15 12 15s2 1.5 4 1.5S18 15 20 15" />
      <path d="M2 19c2 0 2 1.5 4 1.5S10 19 12 19s2 1.5 4 1.5S18 19 20 19" />
      <path d="M7 15V6a2 2 0 0 1 4 0v9M11 9h4" />
    </>
  ),
  wellness: (
    <>
      <path d="M11 20c-3-1-6-3.5-6-7 0-2 1.5-3.5 3-3.5 1.2 0 2.2.8 3 2 .8-1.2 1.8-2 3-2 1.5 0 3 1.5 3 3.5 0 3.5-3 6-6 7Z" />
      <path d="M11 4v3M9 5.5l4 0" />
    </>
  ),
  sport: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="M3 11h16M11 3v16M5 5c2 2 3 4 3 6s-1 4-3 6M17 5c-2 2-3 4-3 6s1 4 3 6" />
    </>
  ),
  comfort: (
    <>
      <path d="M4 11V8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3" />
      <path d="M3 11a2 2 0 0 1 2 2v3h11v-3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v6M3 18v-5" />
    </>
  ),
  tech: (
    <>
      <path d="M11 2 4 5v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V5l-7-3Z" />
      <path d="M8 11l2.2 2.2L15 8.5" />
    </>
  ),
  pin: (
    <>
      <path d="M11 21c4-4.5 7-8 7-11a7 7 0 1 0-14 0c0 3 3 6.5 7 11Z" />
      <circle cx="11" cy="10" r="2.5" />
    </>
  ),
  wave: (
    <>
      <path d="M2 8c2 0 2 1.5 4 1.5S10 8 12 8s2 1.5 4 1.5S18 8 20 8" />
      <path d="M2 13c2 0 2 1.5 4 1.5S10 13 12 13s2 1.5 4 1.5S18 13 20 13" />
      <path d="M2 18c2 0 2 1.5 4 1.5S10 18 12 18s2 1.5 4 1.5S18 18 20 18" />
    </>
  ),
  walk: (
    <>
      <circle cx="12" cy="4" r="1.6" />
      <path d="M12 7v6M12 9l3 2M12 9 9 12M12 13l2 6M12 13l-2 6" />
    </>
  ),
  city: (
    <>
      <path d="M3 20h18M5 20V8l5-3 5 3v12M9 11h2M9 14h2M14 11h1M14 14h1M5 20v-6h4" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V6l6-3v18M10 21V9l7 3v9M4 21h16M7 8h0M7 11h0M13 13h0M13 16h0" />
    </>
  ),
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5Z" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  percent: (
    <>
      <path d="M5 19 19 5" />
      <circle cx="7.5" cy="7.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M4 9h16M8 3v4M16 3v4" />
    </>
  ),
  crane: (
    <>
      <path d="M5 21V4l14 3M5 4l4 0M9 8V4M6 21h6M9 21v-6" />
      <path d="M12 7v3M12 10h4" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="M11 11l8 8M16 16l2-2M19 19l1.5-1.5" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  diamond: (
    <>
      <path d="M6 3h12l3 5-9 13L3 8l3-5Z" />
      <path d="M3 8h18M9 3 7 8l5 13M15 3l2 5-5 13" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="M3 13l9 5 9-5M3 18l9 5 9-5" />
    </>
  ),
  arrowDown: <path d="M12 4v16M6 14l6 6 6-6" />,
  arrowRight: <path d="M4 12h15M13 6l6 6-6 6" />,
  check: <path d="M4 12l5 5L20 6" />,
  phone: (
    <path d="M6 3h3l2 5-2 1.5a11 11 0 0 0 5 5L21 16v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-3Z" />
  ),
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Zm4.4 12.4c-.2.6-1.2 1.1-1.7 1.1-.4 0-1 .1-3.4-1s-3.6-3.6-3.7-3.8-.8-1.1-.8-2.1.5-1.4.7-1.6.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.7c0 .2 0 .3-.1.4l-.3.4-.3.3c-.1.1-.2.2-.1.4s.5.9 1.1 1.4c.8.7 1.4.9 1.6 1s.3.1.4 0l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.4.3s.1.5-.1 1.1Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  ruler: (
    <>
      <rect x="3" y="8" width="18" height="8" rx="1" transform="rotate(0 12 12)" />
      <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
    </>
  ),
};

export function Icon({ name, className = "h-6 w-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] ?? null}
    </svg>
  );
}
