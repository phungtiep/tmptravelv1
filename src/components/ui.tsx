import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "brand",
  className = "",
}: {
  children: ReactNode;
  tone?: "brand" | "cta" | "teal" | "grey";
  className?: string;
}) {
  const tones: Record<string, string> = {
    brand: "bg-brand-100 text-brand-700",
    cta: "bg-orange-100 text-cta-700",
    teal: "bg-teal-100 text-teal-800",
    grey: "bg-gray-100 text-gray-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-[28px] sm:leading-tight">
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-[15px] text-gray-600">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}
