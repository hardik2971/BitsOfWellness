import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  size?: "lg" | "md";
  tone?: "light" | "dark";
  className?: string;
  id?: string;
};

export function SectionHeading({
  title,
  subtitle,
  as: Tag = "h2",
  align = "left",
  size = "md",
  tone = "light",
  className = "",
  id,
}: Props) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Tag id={id} className={`${size === "lg" ? "display-lg" : "display-md"} ${tone === "dark" ? "text-white" : "text-ink"}`}>
        {title}
      </Tag>
      {subtitle ? (
        <p className={`lead mt-4 max-w-2xl ${align === "center" ? "mx-auto" : ""} ${tone === "dark" ? "text-leaf-200" : "text-muted"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/** Kept for older call sites; renders plain text (no single-word colour accents). */
export function Hl({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
